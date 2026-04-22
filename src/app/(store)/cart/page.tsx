"use client";

import { useCartStore } from "@/lib/store/cartStore";
import { Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  const router = useRouter();

  const handleCheckout = () => {
    // In a real app, check if logged in here, then route to Stripe/PayFast
    router.push('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter text-zinc-900 mb-4">Your Garage is Empty</h1>
        <p className="text-zinc-500 mb-8">Looks like you haven't added any parts yet.</p>
        <Link href="/catalogue" className="bg-red-600 text-white px-8 py-4 font-black uppercase italic tracking-widest hover:bg-black transition-colors inline-block rounded-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-black uppercase italic tracking-tighter text-zinc-900 mb-8 border-b border-zinc-200 pb-4">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left: Items List */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 p-4 border border-zinc-200 rounded-sm bg-white items-center">
              <div className="w-24 h-24 bg-zinc-50 border border-zinc-100 rounded-sm overflow-hidden flex-shrink-0">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-2" />
              </div>
              
              <div className="flex-grow">
                <Link href={`/product/${item.id}`} className="font-black text-sm uppercase tracking-tight hover:text-red-600 transition-colors line-clamp-1">
                  {item.name}
                </Link>
                <div className="text-red-600 font-black italic mt-1">
                  R{item.price.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-zinc-200 rounded-sm">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-zinc-100">-</button>
                  <span className="px-3 py-1 font-bold text-sm border-x border-zinc-200">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-zinc-100">+</button>
                </div>
                <button onClick={() => removeItem(item.id)} className="p-2 text-zinc-400 hover:text-red-600 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-sm p-6 h-fit">
          <h3 className="font-black uppercase italic text-lg mb-6">Order Summary</h3>
          
          <div className="space-y-3 text-sm border-b border-zinc-200 pb-4 mb-4">
            <div className="flex justify-between">
              <span className="text-zinc-500">Subtotal</span>
              <span className="font-bold">R{getTotal().toLocaleString("en-ZA", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Shipping</span>
              <span className="font-bold text-green-600">Calculated at checkout</span>
            </div>
          </div>

          <div className="flex justify-between items-end mb-6">
            <span className="font-black uppercase text-sm">Total</span>
            <span className="text-2xl font-black italic text-red-600">
              R{getTotal().toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
            </span>
          </div>

          <button onClick={handleCheckout} className="w-full bg-red-600 text-white font-black uppercase italic tracking-widest py-4 rounded-sm hover:bg-black transition-colors flex items-center justify-center gap-2 group">
            Proceed to Checkout <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase font-bold text-zinc-400 tracking-widest">
            <ShieldCheck size={14} /> Secure Encrypted Checkout
          </div>
        </div>

      </div>
    </div>
  );
}