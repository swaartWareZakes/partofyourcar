"use client"; // <--- Required to use Zustand store

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore"; // <--- ZUSTAND IMPORT

interface ProductCardProps {
  id: string;
  name: string;
  price: string | number;
  oldPrice?: string | number | null;
  imageUrl: string;
  isNew?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  oldPrice,
  imageUrl,
  isNew,
}: ProductCardProps) {
  // Pull the addItem function from our store
  const addItem = useCartStore((state) => state.addItem);

  // Calculate discount percentage if oldPrice exists
  const discount =
    oldPrice && Number(oldPrice) > Number(price)
      ? Math.round(((Number(oldPrice) - Number(price)) / Number(oldPrice)) * 100)
      : 0;

  // Handle the Add to Cart click
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent the Link from navigating when clicking the button
    
    addItem({
      id,
      name,
      price: Number(price),
      imageUrl: imageUrl || "https://via.placeholder.com/300?text=No+Image"
    });
  };

  return (
    <div className="group bg-white border border-zinc-200 rounded-sm p-4 hover:shadow-xl transition-all duration-300 relative flex flex-col h-full">
      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
        {isNew && (
          <span className="bg-[#E22120] text-white text-[9px] font-black px-2 py-1 uppercase italic rounded-sm shadow-sm">
            New
          </span>
        )}
        {discount > 0 && (
          <span className="bg-black text-white text-[9px] font-black px-2 py-1 uppercase italic rounded-sm shadow-sm">
            -{discount}%
          </span>
        )}
      </div>

      {/* Linked Image Area */}
      <Link href={`/product/${id}`} className="block relative aspect-square mb-4 bg-zinc-50 rounded-sm overflow-hidden border border-zinc-100">
        <img
          src={imageUrl || "https://via.placeholder.com/300?text=No+Image"}
          alt={name}
          className="object-contain w-full h-full p-4 group-hover:scale-110 transition-transform duration-500 mix-blend-multiply"
        />
      </Link>

      <div className="flex-1 flex flex-col">
        <p className="text-[9px] text-zinc-400 uppercase tracking-widest mb-1 font-bold">
          Genuine Parts
        </p>

        {/* Linked Title */}
        <Link href={`/product/${id}`}>
          <h4 className="font-black text-[13px] uppercase tracking-tight mb-2 text-zinc-900 group-hover:text-[#E22120] transition-colors line-clamp-2 leading-tight min-h-[2.5em]">
            {name}
          </h4>
        </Link>

        <div className="mt-auto flex items-end gap-2 mb-4">
          <span className="text-lg font-black text-[#E22120] italic">
            R{Number(price).toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
          </span>
          {oldPrice && (
            <span className="text-zinc-400 line-through text-xs mb-1 font-medium">
              R{Number(oldPrice).toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-zinc-900 hover:bg-[#E22120] text-white text-[10px] font-black py-3 uppercase italic tracking-widest transition-all rounded-sm flex items-center justify-center gap-2 group/btn active:scale-95"
        >
          <ShoppingCart size={14} className="text-zinc-400 group-hover/btn:text-white transition-colors" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}