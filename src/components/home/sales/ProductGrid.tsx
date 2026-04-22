"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/browser";
import ProductCard from "@/components/ui/ProductCard";

interface Props {
  title: string;
  viewAllLink: string;
  limit?: number;
  sort?: "created_at" | "price" | "discount_percent";
}

export default function ProductGrid({ title, viewAllLink, limit = 4, sort = "created_at" }: Props) {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .order(sort, { ascending: false })
        .limit(limit);
      
      if (data) setProducts(data);
      setLoading(false);
    }
    load();
  }, [limit, sort, supabase]);

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <h2 className="text-xl font-black uppercase italic tracking-tighter text-zinc-900 border-l-4 border-red-600 pl-3">
          {title}
        </h2>
        <Link
          href={viewAllLink}
          className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-zinc-400 hover:text-red-600 transition-colors"
        >
          View all →
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="h-[340px] bg-zinc-50 rounded-sm animate-pulse border border-zinc-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id} // <--- ADDED THIS to fix the error
              name={p.name}
              price={Number(p.price).toFixed(2)}
              oldPrice={null} 
              imageUrl={p.image_urls?.[0] || ""}
              isNew={sort === "created_at"}
            />
          ))}
        </div>
      )}
    </section>
  );
}