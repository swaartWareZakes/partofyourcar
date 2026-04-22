import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { createClient } from '@supabase/supabase-js';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    let { messages, vehicle } = await req.json();

    // 1. TWO-AGENT VISION PIPELINE
    // Check if the last message contains an image
    const lastMessage = messages[messages.length - 1];
    
    if (Array.isArray(lastMessage.content)) {
      const imageItem = lastMessage.content.find((c: any) => c.type === 'image_url');
      const textItem = lastMessage.content.find((c: any) => c.type === 'text');
      
      if (imageItem) {
        // AGENT 1 (The Eyes): Ask the Vision model to identify the part
        const visionResponse = await groq.chat.completions.create({
          model: 'meta-llama/llama-4-scout-17b-16e-instruct',
          messages: [
            { role: "system", content: "You are an expert car mechanic. Identify the car part in the image concisely." },
            { role: "user", content: lastMessage.content }
          ],
        });

        const identifiedPart = visionResponse.choices[0].message.content;
        const originalText = textItem ? textItem.text : "";

        // Rewrite the message so Agent 2 only sees text (preventing vision/tool conflicts)
        messages[messages.length - 1] = {
          role: "user",
          content: `[System Note: I uploaded an image. The vision system identified it as: ${identifiedPart}]. My message: ${originalText}`
        };
      }
    }

    // 2. THE MAIN BRAIN (AGENT 2)
    const systemPrompt = `
      You are an expert car mechanic AI assistant for 'Part Of Your Car'. 
      You help users diagnose issues, identify parts, and find parts in stock.
      
      CRITICAL INSTRUCTION:
      If the user asks for a part, OR if the system note indicates they uploaded an image of a part, YOU MUST use the 'search_inventory' tool to search the database. 
      Use a broad keyword (like "brake", "filter", "plug") and execute the search_inventory tool. 
      DO NOT say "I will search", JUST CALL THE TOOL IMMEDIATELY.
      
      Current vehicle context: ${vehicle?.year || 'Unknown'} ${vehicle?.make || ''} ${vehicle?.model || ''}.
    `;

    const toolsPayload = [
      {
        type: "function",
        function: {
          name: "search_inventory",
          description: "Search the store database for car parts.",
          parameters: {
            type: "object",
            properties: {
              searchTerm: { type: "string", description: "A broad keyword for the part (e.g., 'brake', 'filter')" }
            },
            required: ["searchTerm"]
          }
        }
      }
    ];

    // Call the 70B Versatile model with Tools enabled
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      tools: toolsPayload as any,
      tool_choice: "auto",
    });

    const responseMessage = response.choices[0].message;

    // 3. HANDLE DATABASE SEARCH (The Tool Call)
    if (responseMessage.tool_calls) {
      messages.push(responseMessage);

      for (const toolCall of responseMessage.tool_calls) {
        if (toolCall.type === "function" && toolCall.function.name === "search_inventory") {
          const args = JSON.parse(toolCall.function.arguments);
          
          const { data: products } = await supabase
            .from('products')
            .select('id, name, price, image_urls')
            .ilike('name', `%${args.searchTerm}%`)
            .limit(4);

          messages.push({
            tool_call_id: toolCall.id,
            role: "tool",
            name: "search_inventory",
            content: JSON.stringify(products || []),
          });
        }
      }

      // 4. FINAL FORMATTING (Return DB results to User)
      const finalResponse = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: "system", content: systemPrompt }, ...messages],
      });

      const toolDataMessage = messages.find((m: any) => m.role === "tool");
      let productsData = [];
      if (toolDataMessage) {
         productsData = JSON.parse(toolDataMessage.content);
      }

      return NextResponse.json({ 
        message: finalResponse.choices[0].message,
        products: productsData 
      });
    }

    // Return normal text response if no tools were called
    return NextResponse.json({ message: responseMessage, products: [] });

  } catch (error: any) {
    console.error("Groq Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}