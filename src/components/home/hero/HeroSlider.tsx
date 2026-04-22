"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/browser";

type Banner = {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  priority: number;
};

export default function HeroSlider() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [index, setIndex] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    async function fetchBanners() {
      const { data } = await supabase
        .from("site_banners")
        .select("*")
        .eq("is_active", true)
        .order("priority", { ascending: true });
      if (data) setBanners(data);
    }
    fetchBanners();
  }, [supabase]);

  // Auto-rotate
  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 6000);
    return () => clearInterval(t);
  }, [banners.length]);

  const active = banners[index];

  return (
    <section className="bg-[#F2F4F7] rounded-sm relative aspect-[12/5] flex items-center overflow-hidden border border-zinc-100 shadow-sm">
      <div className="relative z-10 pl-10 md:pl-16 max-w-xl">
        <span className="text-red-600 font-bold uppercase tracking-widest text-[10px] md:text-[11px] italic mb-2 block">
          {active ? "Featured Deal" : "Welcome"}
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-tighter text-zinc-900 leading-[0.9]">
          {active?.title || "Performance Parts"}
        </h1>

        <h5 className="text-zinc-500 font-bold uppercase tracking-widest mt-4 text-xs md:text-sm">
          {active?.subtitle || "Upgrade Your Ride Today"}
        </h5>

        <Link
          href={active?.link_url || "/catalogue"}
          className="inline-block mt-8 md:mt-10 bg-black text-white px-8 md:px-10 py-3 md:py-4 font-black uppercase italic tracking-widest hover:bg-red-600 transition-all rounded-full text-xs md:text-sm shadow-xl shadow-black/10 hover:shadow-red-600/20"
        >
          Shop Now
        </Link>
      </div>

      <div className="absolute -right-20 md:right-[-120px] top-1/2 -translate-y-1/2 w-[90%] md:w-[72%] pointer-events-none">
        <img
          src={active?.image_url || "https://automize.risingbamboo.com/wp-content/uploads/2023/11/layer-1.png"}
          className="w-full h-full object-contain drop-shadow-2xl scale-110"
          alt="Hero"
        />
      </div>

      <div className="absolute bottom-6 left-10 md:left-16 flex gap-2">
        {(banners.length ? banners : [0]).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full border-2 transition-all ${
              idx === index ? "border-red-600 bg-red-600" : "border-zinc-300 bg-transparent"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}