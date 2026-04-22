"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { Suspense } from "react";

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-[70vh] bg-white flex items-center justify-center py-20">
      <div className="container mx-auto px-4 max-w-xl text-center space-y-8">
        
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-100">
          <CheckCircle size={48} className="text-green-500" />
        </div>

        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-zinc-900">
          Order Confirmed!
        </h1>
        
        <p className="text-zinc-500 text-sm leading-relaxed max-w-md mx-auto">
          Your parts are secured. We've received your order and our warehouse team is already preparing it for shipment.
        </p>

        <div className="bg-[#F2F4F7] p-6 rounded-sm border border-zinc-200 inline-block w-full max-w-md mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">Order Reference</p>
          <p className="font-mono text-zinc-900 font-bold">#{orderId || "SYS-ERROR-ID"}</p>
        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row items-center justify-center gap-4">
          <Link href="/account" className="w-full md:w-auto flex items-center justify-center gap-2 border border-zinc-200 px-8 py-4 font-black uppercase italic tracking-widest text-[11px] hover:border-black hover:text-black transition-colors rounded-sm text-zinc-600">
            <Package size={16} /> Track Order
          </Link>
          <Link href="/catalogue" className="w-full md:w-auto flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-4 font-black uppercase italic tracking-widest text-[11px] hover:bg-black transition-colors rounded-sm">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </div>
  );
}