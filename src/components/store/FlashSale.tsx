"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Star, Heart } from "lucide-react";

type Deal = {
  id: string;
  name: string;
  price: number;
  discount_percent: number;
  image_urls: string[] | null;
};

export default function FlashSale() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchDeals() {
      const { data } = await supabase
        .from("products")
        .select("id,name,price,discount_percent,image_urls")
        .eq("is_flash_sale", true)
        .order("created_at", { ascending: false })
        .limit(2);

      setDeals((data || []) as Deal[]);
    }

    fetchDeals();
  }, [supabase]);

  if (!deals.length) return null;

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900">
            Flash Sale
          </h3>
          <div className="flex gap-2">
            <span className="w-2 h-2 rounded-full bg-red-600" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deals.map((deal) => {
            const salePrice = (deal.price * (1 - deal.discount_percent / 100)).toFixed(2);

            return (
              <div
                key={deal.id}
                className="bg-white border border-zinc-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="p-5 flex gap-6">
                  <div className="w-40 h-40 bg-zinc-50 border border-zinc-200 rounded-md flex items-center justify-center overflow-hidden">
                    {deal.image_urls?.[0] ? (
                      <img
                        src={deal.image_urls[0]}
                        alt={deal.name}
                        className="w-full h-full object-contain"
                      />
                    ) : null}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-yellow-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <button className="text-zinc-400 hover:text-red-600 transition">
                        <Heart size={18} />
                      </button>
                    </div>

                    <p className="mt-2 text-sm font-bold text-zinc-900 line-clamp-2">
                      {deal.name}
                    </p>

                    <div className="mt-3 flex items-end gap-3">
                      <span className="text-red-600 font-black text-lg">
                        R{salePrice}
                      </span>
                      <span className="text-zinc-400 line-through text-sm">
                        R{Number(deal.price).toFixed(2)}
                      </span>
                      <span className="ml-auto bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase">
                        -{deal.discount_percent}%
                      </span>
                    </div>

                    {/* simple countdown blocks (static for now) */}
                    <div className="mt-4 flex gap-2">
                      {["Days", "Hrs", "Min", "Sec"].map((label) => (
                        <div
                          key={label}
                          className="bg-yellow-300 text-black rounded-sm px-3 py-2 text-center"
                        >
                          <div className="text-xs font-black leading-none">00</div>
                          <div className="text-[9px] font-bold uppercase leading-none mt-1">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* progress */}
                    <div className="mt-4">
                      <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                        <div className="h-full bg-red-600 w-[55%]" />
                      </div>
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        Limited stock
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}