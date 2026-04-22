"use client";
import ProductGrid from "@/components/home/sales/ProductGrid";
import { Percent } from "lucide-react";

export default function DealsPage() {
  return (
    <div className="container mx-auto px-4 py-10 space-y-12">
      <div className="bg-red-600 text-white p-10 rounded-sm text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="relative z-10">
          <Percent size={48} className="mx-auto mb-4 opacity-50" />
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
            Flash Deals & Offers
          </h1>
          <p className="text-red-100 font-bold uppercase tracking-widest text-xs">
            Grab them before the finish line
          </p>
        </div>
      </div>

      {/* Reusing ProductGrid but sorting by price or creating a new filter in that component later if needed */}
      {/* For now we sort by price to show cheapest/best deals first or add a filter prop later */}
      <ProductGrid 
        title="Current Flash Sales" 
        viewAllLink="/catalogue" 
        limit={12} 
        sort="discount_percent" // Ensure ProductGrid handles this sort key
      />
    </div>
  );
}