"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Wrench, Camera, UploadCloud, Send, ShieldCheck, AlertCircle, X } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";

type Message = {
  role: "user" | "assistant";
  content: string;
  imageUrl?: string;
  products?: any[];
};

export default function AiMechanicPage() {
  const [mode, setMode] = useState<"diagnose" | "identify">("diagnose");
  const [vehicle, setVehicle] = useState({ year: "", make: "", model: "" });
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Welcome to the digital garage. Do you need help diagnosing a problem, or do you have a photo of a part you need me to identify?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  // NEW: State to hold the image before sending
  const [stagedImage, setStagedImage] = useState<string | null>(null); 
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      // Just stage the image, DO NOT send yet!
      setStagedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
    
    // Reset file input so you can upload the same file again if needed
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const sendToAI = async () => {
    const textContent = input.trim();
    if (!textContent && !stagedImage) return;

    // Bundle the text and the staged image together
    const newUserMsg: Message = { 
      role: "user", 
      content: textContent, 
      imageUrl: stagedImage || undefined 
    };
    
    setMessages((prev) => [...prev, newUserMsg]);
    setInput("");
    setStagedImage(null); // Clear the staging area
    setLoading(true);

    try {
      const formattedMessages = messages.map(m => ({ role: m.role, content: m.content })).concat({
        role: "user",
        content: stagedImage 
          ? [
              { type: "text", text: textContent || "Can you identify this part and check if we have it in stock?" },
              { type: "image_url", image_url: { url: stagedImage } }
            ] as any 
          : textContent
      });

      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ messages: formattedMessages, vehicle }),
      });
      
      const data = await res.json();
      
      const replyContent = data.message?.content || "Connection to the garage lost. Try again.";
      const relatedProducts = data.products || [];

      setMessages((prev) => [
        ...prev, 
        { role: "assistant", content: replyContent, products: relatedProducts }
      ]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: "assistant", content: "System error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F2F4F7] min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter text-zinc-900 flex items-center gap-3">
            <Bot className="text-red-600" size={40} /> AI Mechanic
          </h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-2">
            Powered by next-generation diagnostics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: Context & Mode Selection */}
          <div className="space-y-6">
            <div className="bg-white p-6 border border-zinc-200 rounded-sm shadow-sm">
              <h3 className="font-black uppercase italic text-sm mb-4">Select Mode</h3>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setMode("diagnose")}
                  className={`flex items-center gap-3 p-4 border rounded-sm transition-all ${mode === "diagnose" ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 text-zinc-600 hover:border-zinc-300"}`}
                >
                  <Wrench size={20} />
                  <div className="text-left">
                    <p className="font-black uppercase text-xs">Diagnose Issue</p>
                    <p className="text-[10px] uppercase text-zinc-500">Chat with the mechanic</p>
                  </div>
                </button>

                <button 
                  onClick={() => setMode("identify")}
                  className={`flex items-center gap-3 p-4 border rounded-sm transition-all ${mode === "identify" ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 text-zinc-600 hover:border-zinc-300"}`}
                >
                  <Camera size={20} />
                  <div className="text-left">
                    <p className="font-black uppercase text-xs">Identify Part</p>
                    <p className="text-[10px] uppercase text-zinc-500">Upload an image</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="bg-white p-6 border border-zinc-200 rounded-sm shadow-sm">
              <h3 className="font-black uppercase italic text-sm mb-4">Vehicle Context</h3>
              <p className="text-[10px] text-zinc-500 uppercase mb-4">Help the AI by specifying your car.</p>
              <div className="space-y-3">
                <input placeholder="Year (e.g. 2018)" value={vehicle.year} onChange={e => setVehicle({...vehicle, year: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs outline-none focus:border-red-600" />
                <input placeholder="Make (e.g. Volkswagen)" value={vehicle.make} onChange={e => setVehicle({...vehicle, make: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs outline-none focus:border-red-600" />
                <input placeholder="Model (e.g. Golf 7 GTI)" value={vehicle.model} onChange={e => setVehicle({...vehicle, model: e.target.value})} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs outline-none focus:border-red-600" />
              </div>
            </div>
          </div>

          {/* RIGHT: Interaction Area */}
          <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-sm shadow-sm flex flex-col h-[650px]">
            
            {/* Header */}
            <div className="p-4 border-b border-zinc-100 bg-zinc-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-500" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900">System Online</span>
              </div>
              {mode === "identify" && (
                 <span className="text-[10px] font-bold text-red-600 uppercase flex items-center gap-1"><AlertCircle size={12}/> Visual Mode Active</span>
              )}
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                  
                  <div className={`max-w-[85%] p-4 rounded-sm text-sm leading-relaxed ${m.role === "user" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-800 border border-zinc-200"}`}>
                    {m.imageUrl && (
                      <img src={m.imageUrl} alt="Uploaded part" className="w-48 h-48 object-cover rounded-sm mb-3 border border-white/20" />
                    )}
                    {m.content}
                  </div>

                  {m.products && m.products.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-4 pl-4 border-l-2 border-red-600 w-full max-w-[85%]">
                      {m.products.map((p) => (
                        <div key={p.id}>
                          <ProductCard id={p.id} name={p.name} price={Number(p.price).toFixed(2)} imageUrl={p.image_urls?.[0] || ""} />
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              ))}
              {loading && <div className="text-xs text-zinc-400 font-bold uppercase italic flex items-center gap-2"> <Bot size={14} className="animate-bounce" /> AI is analyzing...</div>}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-zinc-100 bg-zinc-50 flex flex-col gap-3">
              
              {/* Image Staging Preview */}
              {stagedImage && (
                <div className="relative w-20 h-20 rounded-md overflow-hidden border-2 border-red-600">
                  <img src={stagedImage} className="w-full h-full object-cover opacity-75" alt="Staged" />
                  <button onClick={() => setStagedImage(null)} className="absolute top-1 right-1 bg-black text-white rounded-full p-1 hover:bg-red-600">
                    <X size={12} />
                  </button>
                </div>
              )}

              {mode === "identify" && !stagedImage && (
                <div>
                  <input type="file" accept="image/*" hidden ref={fileInputRef} onChange={handleImageUpload} />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-zinc-300 p-4 rounded-sm text-zinc-500 hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-all flex items-center justify-center gap-2"
                  >
                    <UploadCloud size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Click to attach photo</span>
                  </button>
                </div>
              )}

              <div className="flex gap-2">
                <input
                  className="flex-1 bg-white border border-zinc-200 rounded-sm px-4 py-3 text-sm outline-none focus:border-red-600"
                  placeholder={mode === "diagnose" ? "Describe your car's symptoms..." : "Add notes about the image (e.g., 'Do you have this part?')..."}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendToAI()}
                />
                <button 
                  onClick={sendToAI}
                  disabled={loading || (!input.trim() && !stagedImage)}
                  className="bg-red-600 text-white px-6 rounded-sm hover:bg-zinc-900 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 font-black uppercase italic tracking-widest text-[10px]"
                >
                  <Send size={16} /> Send
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}