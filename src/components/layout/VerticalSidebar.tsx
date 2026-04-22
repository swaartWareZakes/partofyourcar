// src/components/layout/VerticalSidebar.tsx
"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { ChevronRight, Disc, LayoutList, Plus } from "lucide-react";
import Link from "next/link";

export default function VerticalSidebar() {
  const [categories, setCategories] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function getCats() {
      // Fetch all, but we will slice in render
      const { data } = await supabase.from("categories").select("*").order("name");
      if (data) setCategories(data);
    }
    getCats();
  }, []);

  // Limit to 10 for Home Page sidebar
  const displayedCategories = categories.slice(0, 10);
  const hasMore = categories.length > 10;

  return (
    <aside className="w-72 bg-white border border-zinc-200 rounded-sm overflow-hidden hidden lg:block shadow-sm">
      <div className="bg-[#E22120] px-5 py-4 text-white font-black uppercase italic tracking-widest flex items-center gap-3">
        <LayoutList size={20} /> Shop By Category
      </div>

      <nav className="p-0">
        {displayedCategories.map((cat, idx) => (
          <Link
            href={`/catalogue?category=${cat.id}`}
            key={cat.id}
            className={`flex items-center justify-between px-5 py-3.5 hover:bg-zinc-50 cursor-pointer group transition-all ${
              idx !== displayedCategories.length - 1 ? 'border-b border-zinc-100' : ''
            }`}
          >
            <div className="flex items-center gap-3 text-zinc-600 group-hover:text-red-600 transition-colors">
              <Disc size={16} strokeWidth={1.5} />
              <span className="text-[12px] font-bold uppercase tracking-wide">{cat.name}</span>
            </div>
            <ChevronRight size={14} className="text-zinc-300 group-hover:text-red-600 transition-colors" />
          </Link>
        ))}

        {hasMore && (
           <Link 
             href="/catalogue" 
             className="flex items-center justify-center gap-2 px-5 py-4 bg-zinc-50 text-[11px] font-black uppercase tracking-widest text-zinc-500 hover:bg-zinc-100 hover:text-red-600 transition-colors border-t border-zinc-100"
           >
             <Plus size={12} /> View All {categories.length} Categories
           </Link>
        )}
      </nav>
    </aside>
  );
}