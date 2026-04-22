"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import ProductCard from "@/components/ui/ProductCard";
import ShopSidebar from "@/components/store/catalogue/ShopSidebar";
import { SlidersHorizontal, ArrowDownAZ, ArrowUpAZ } from "lucide-react";

// We wrap the content in Suspense because useSearchParams causes client-side de-opt
export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Loading Store...</div>}>
      <CatalogueContent />
    </Suspense>
  );
}

function CatalogueContent() {
  const searchParams = useSearchParams();
  const supabase = createClient();
  
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("created_at"); // created_at | price_asc | price_desc

  // URL Params
  const categoryId = searchParams.get("category");
  const searchQuery = searchParams.get("search");
  const minPrice = searchParams.get("min_price");
  const maxPrice = searchParams.get("max_price");

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      
      let query = supabase.from("products").select("*");

      // 1. Filter by Category
      if (categoryId) {
        query = query.eq("category_id", categoryId);
      }

      // 2. Filter by Search Text (Basic ILIKE)
      if (searchQuery) {
        query = query.ilike("name", `%${searchQuery}%`);
      }

      // 3. Filter by Price
      if (minPrice) query = query.gte("price", minPrice);
      if (maxPrice) query = query.lte("price", maxPrice);

      // 4. Sorting
      if (sort === "price_asc") {
        query = query.order("price", { ascending: true });
      } else if (sort === "price_desc") {
        query = query.order("price", { ascending: false });
      } else {
        query = query.order("created_at", { ascending: false }); // Default: Newest
      }

      const { data, error } = await query;
      
      if (error) console.error(error);
      if (data) setProducts(data);
      setLoading(false);
    }

    fetchProducts();
  }, [categoryId, searchQuery, minPrice, maxPrice, sort, supabase]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs / Header */}
      <div className="mb-8 border-b border-zinc-100 pb-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
           <h1 className="text-3xl font-black uppercase italic tracking-tighter">
             {searchQuery ? `Results for "${searchQuery}"` : "Catalogue"}
           </h1>
           <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">
             Showing {products.length} products
           </p>
        </div>
        
        {/* Mobile Filter Toggle & Sort */}
        <div className="flex gap-4">
          <select 
            className="bg-zinc-50 border border-zinc-200 text-xs font-bold uppercase p-2 rounded-sm outline-none"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="created_at">Newest Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
          <button className="lg:hidden flex items-center gap-2 bg-black text-white px-4 py-2 text-xs font-black uppercase">
            <SlidersHorizontal size={14} /> Filter
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <ShopSidebar />

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
             <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
               {[1,2,3,4,5,6].map(i => (
                 <div key={i} className="h-[380px] bg-zinc-50 animate-pulse rounded-sm border border-zinc-100" />
               ))}
             </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id} // Ensure ProductCard accepts ID for the link
                  name={p.name}
                  price={Number(p.price).toFixed(2)}
                  imageUrl={p.image_urls?.[0] || ""}
                  isNew={false}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-zinc-50 border border-dashed border-zinc-200">
               <p className="text-zinc-400 font-bold uppercase tracking-widest">No products found</p>
               <button 
                 onClick={() => window.location.href = '/catalogue'}
                 className="mt-4 text-red-600 text-xs font-black uppercase border-b border-red-600"
               >
                 Clear Filters
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}