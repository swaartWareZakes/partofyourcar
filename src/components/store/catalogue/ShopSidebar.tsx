"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronRight, Filter } from "lucide-react";

export default function ShopSidebar() {
  const [categories, setCategories] = useState<any[]>([]);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const supabase = createClient();

  useEffect(() => {
    async function fetchCats() {
      const { data } = await supabase.from("categories").select("*").order("name");
      if (data) setCategories(data);
    }
    fetchCats();
  }, [supabase]);

  const applyPriceFilter = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (priceRange.min) params.set("min_price", priceRange.min);
    else params.delete("min_price");
    
    if (priceRange.max) params.set("max_price", priceRange.max);
    else params.delete("max_price");

    router.push(`/catalogue?${params.toString()}`);
  };

  const toggleCategory = (catId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (activeCategory === catId) {
      params.delete("category"); // Toggle off
    } else {
      params.set("category", catId); // Toggle on
    }
    router.push(`/catalogue?${params.toString()}`);
  };

  return (
    <aside className="w-64 shrink-0 hidden lg:block space-y-8">
      {/* Categories Filter */}
      <div className="border border-zinc-200 rounded-sm p-6 bg-white">
        <h3 className="font-black uppercase italic text-sm mb-4 flex items-center justify-between">
          Categories <Filter size={14} className="text-zinc-400" />
        </h3>
        <ul className="space-y-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <li 
                key={cat.id} 
                onClick={() => toggleCategory(cat.id)}
                className={`text-[12px] font-bold uppercase tracking-wide cursor-pointer flex items-center justify-between hover:text-red-600 transition-colors ${isActive ? 'text-red-600' : 'text-zinc-500'}`}
              >
                {cat.name}
                {isActive && <ChevronRight size={14} />}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Filter */}
      <div className="border border-zinc-200 rounded-sm p-6 bg-white">
        <h3 className="font-black uppercase italic text-sm mb-4">Price Range</h3>
        <div className="flex items-center gap-2 mb-4">
          <input 
            type="number" 
            placeholder="Min" 
            value={priceRange.min}
            onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
            className="w-full bg-zinc-50 border border-zinc-200 p-2 text-xs outline-none focus:border-red-600"
          />
          <span className="text-zinc-400">-</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={priceRange.max}
            onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
            className="w-full bg-zinc-50 border border-zinc-200 p-2 text-xs outline-none focus:border-red-600"
          />
        </div>
        <button 
          onClick={applyPriceFilter}
          className="w-full bg-black text-white text-[10px] font-black uppercase py-2 hover:bg-red-600 transition-colors"
        >
          Apply Filter
        </button>
      </div>
    </aside>
  );
}