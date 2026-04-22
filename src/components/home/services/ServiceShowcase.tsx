"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Wrench, MapPin, ArrowUpRight } from "lucide-react";

export default function ServiceShowcase() {
  const [services, setServices] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("services").select("*").eq("is_active", true).order("priority");
      if (data) setServices(data);
    }
    load();
  }, [supabase]);

  if (!services.length) return null;

  return (
    <section className="py-8">
      <div className="flex items-center gap-3 mb-6">
         <Wrench className="text-red-600" />
         <h2 className="text-2xl font-black uppercase italic tracking-tighter text-zinc-900">
           Partner Services
         </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div key={service.id} className="group relative h-64 md:h-80 overflow-hidden rounded-sm border border-zinc-200">
            {/* Background Image */}
            <img 
              src={service.image_url} 
              alt={service.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.3] group-hover:brightness-[0.4]"
            />
            
            {/* Content Overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2 flex items-center gap-2">
                  <MapPin size={12} /> {service.partner_name}
                </p>
                <h3 className="text-2xl md:text-3xl font-black uppercase italic text-white mb-3 leading-none">
                  {service.title}
                </h3>
                <p className="text-zinc-300 text-xs md:text-sm line-clamp-2 mb-6 max-w-md">
                  {service.description}
                </p>
                
                {service.action_link && (
                  <a 
                    href={service.action_link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-red-600 hover:text-white transition-colors rounded-sm"
                  >
                    View Offer <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}