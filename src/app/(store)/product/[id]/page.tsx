"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { useParams } from "next/navigation";
import { CheckCircle2, XCircle, ShoppingCart, ShieldCheck, Truck, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const supabase = createClient();
  
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Fitment State
  const [vehicle, setVehicle] = useState({ make: "", model: "", year: "" });
  const [fitmentStatus, setFitmentStatus] = useState<"idle" | "fits" | "no-fit">("idle");

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await supabase
        .from("products")
        .select(`
          *,
          category:categories(name)
        `)
        .eq("id", id)
        .single();
      
      if (data) setProduct(data);
      setLoading(false);
    }
    fetchProduct();
  }, [id, supabase]);

  const checkFitment = async () => {
    // In a real app, query the 'vehicle_compatibility' table
    // For demo, we'll simulate a check
    setFitmentStatus("idle");
    setTimeout(() => {
      // Dummy logic: if model is entered, say yes.
      if (vehicle.model) setFitmentStatus("fits");
      else setFitmentStatus("no-fit");
    }, 800);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Part Details...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center">Product Not Found</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-8">
        <Link href="/">Home</Link> <ChevronRight size={10} />
        <Link href="/catalogue">Catalogue</Link> <ChevronRight size={10} />
        <span className="text-zinc-900">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-zinc-50 border border-zinc-200 rounded-sm flex items-center justify-center overflow-hidden relative">
            {product.is_flash_sale && (
              <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black uppercase px-3 py-1 z-10">
                On Sale
              </span>
            )}
            <img 
              src={product.image_urls?.[selectedImage] || ""} 
              alt={product.name} 
              className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" 
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.image_urls?.map((url: string, idx: number) => (
              <div 
                key={idx} 
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square border rounded-sm cursor-pointer p-2 ${selectedImage === idx ? 'border-red-600 bg-zinc-50' : 'border-zinc-100 hover:border-zinc-300'}`}
              >
                <img src={url} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-black uppercase italic tracking-tighter text-zinc-900 leading-none mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-500">
               <span>SKU: {product.sku}</span>
               <span className="w-1 h-1 bg-zinc-300 rounded-full"></span>
               <span className="text-red-600">{product.category?.name || "Part"}</span>
            </div>
          </div>

          <div className="border-y border-zinc-100 py-6 space-y-4">
             <div className="flex items-end gap-4">
               <span className="text-5xl font-black italic text-zinc-900">
                 R{Number(product.price).toFixed(2)}
               </span>
               {product.discount_percent > 0 && (
                 <span className="text-xl line-through text-zinc-400 mb-2">
                   R{(Number(product.price) * (1 + product.discount_percent/100)).toFixed(2)}
                 </span>
               )}
             </div>
             
             <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
                <span className={`w-3 h-3 rounded-full ${product.stock_quantity > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                {product.stock_quantity > 0 ? `${product.stock_quantity} In Stock` : "Out of Stock"}
             </div>
          </div>

          {/* Add to Cart Actions */}
          <div className="flex gap-4">
             <div className="w-20">
               <input type="number" defaultValue={1} min={1} className="w-full h-14 border border-zinc-200 bg-zinc-50 text-center font-bold outline-none focus:border-black" />
             </div>
             <button className="flex-1 bg-red-600 hover:bg-red-700 text-white h-14 font-black uppercase italic tracking-widest text-sm flex items-center justify-center gap-3 transition-colors">
               <ShoppingCart size={18} /> Add to Cart
             </button>
          </div>

          {/* Fitment Checker */}
          <div className="bg-zinc-900 text-white p-6 rounded-sm">
             <h3 className="font-black uppercase italic text-sm mb-4 flex items-center gap-2">
               <ShieldCheck className="text-red-600" /> Will it fit my car?
             </h3>
             <div className="grid grid-cols-3 gap-3 mb-4">
                <input 
                  placeholder="Year (e.g 2020)" 
                  className="bg-zinc-800 border-none p-3 text-xs outline-none focus:ring-1 focus:ring-red-600" 
                  onChange={e => setVehicle({...vehicle, year: e.target.value})}
                />
                <input 
                  placeholder="Make (e.g BMW)" 
                  className="bg-zinc-800 border-none p-3 text-xs outline-none focus:ring-1 focus:ring-red-600" 
                  onChange={e => setVehicle({...vehicle, make: e.target.value})}
                />
                <input 
                  placeholder="Model" 
                  className="bg-zinc-800 border-none p-3 text-xs outline-none focus:ring-1 focus:ring-red-600" 
                  onChange={e => setVehicle({...vehicle, model: e.target.value})}
                />
             </div>
             
             {fitmentStatus === "idle" && (
                <button onClick={checkFitment} className="w-full bg-white text-black font-black uppercase text-[10px] py-3 hover:bg-zinc-200">
                  Check Compatibility
                </button>
             )}
             
             {fitmentStatus === "fits" && (
               <div className="bg-green-500/20 text-green-400 border border-green-500/50 p-3 text-center text-xs font-bold uppercase flex items-center justify-center gap-2">
                 <CheckCircle2 size={16} /> This part fits your vehicle
               </div>
             )}

             {fitmentStatus === "no-fit" && (
               <div className="bg-red-500/20 text-red-400 border border-red-500/50 p-3 text-center text-xs font-bold uppercase flex items-center justify-center gap-2">
                 <XCircle size={16} /> Does not fit specified vehicle
               </div>
             )}
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4 pt-4">
             <div className="flex items-center gap-3 border border-zinc-100 p-4">
                <Truck className="text-zinc-400" size={24} />
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-900">Free Shipping</p>
                  <p className="text-[10px] text-zinc-500">On orders over R2500</p>
                </div>
             </div>
             <div className="flex items-center gap-3 border border-zinc-100 p-4">
                <ShieldCheck className="text-zinc-400" size={24} />
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-900">Warranty</p>
                  <p className="text-[10px] text-zinc-500">12 Month Manufacturer</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description & Specs */}
      <div className="mt-20">
         <div className="border-b border-zinc-200 flex gap-8 mb-8">
            <button className="pb-4 border-b-2 border-red-600 text-sm font-black uppercase italic tracking-widest text-zinc-900">
              Description
            </button>
            <button className="pb-4 border-b-2 border-transparent text-sm font-black uppercase italic tracking-widest text-zinc-400 hover:text-zinc-600">
              Specifications
            </button>
            <button className="pb-4 border-b-2 border-transparent text-sm font-black uppercase italic tracking-widest text-zinc-400 hover:text-zinc-600">
              Reviews (0)
            </button>
         </div>

         <div className="max-w-4xl text-zinc-600 leading-relaxed space-y-6">
            <p className="whitespace-pre-line">{product.description || "No description available for this high-performance part."}</p>
         </div>
      </div>
    </div>
  );
}