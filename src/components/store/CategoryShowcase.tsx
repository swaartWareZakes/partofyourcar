"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import ProductCard from "@/components/ui/ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  tag?: string;      // Filter by tag (e.g., 'trending')
  limit?: number;
}

export default function CategoryShowcase({ title, tag, limit = 4 }: Props) {
  const [products, setProducts] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      let query = supabase
        .from("products")
        .select("id,name,price,image_urls,is_flash_sale,discount_percent")
        .limit(limit);

      if (tag) {
        query = query.contains("tags", [tag]);
      }

      const { data } = await query;
      if (data) setProducts(data);
    }
    fetchData();
  }, [tag, limit, supabase]);

  if (products.length === 0) return null;

  return (
    <section className="py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-zinc-900 border-l-4 border-red-600 pl-4">
          {title}
        </h2>
        <Link href="/catalogue" className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-red-600 transition-colors">
          View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}       // Used by React
            id={p.id}        // <--- ADDED: Used by our component for the Link
            name={p.name}
            price={Number(p.price).toFixed(2)}
            imageUrl={p.image_urls?.[0] || ""}
            isNew={false}
          />
        ))}
      </div>
    </section>
  );
}