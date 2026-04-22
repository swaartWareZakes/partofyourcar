"use client";
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/browser';
import { PackagePlus, Search, Filter, Trash2, Edit } from 'lucide-react';
import Link from 'next/link';

export default function InventoryPage() {
  const [products, setProducts] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  }

  async function deleteProduct(id: string) {
    if (!confirm("Are you sure? This cannot be undone.")) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) fetchProducts();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter">Part Inventory</h2>
        <Link href="/inventory/new" className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold text-xs uppercase flex items-center gap-2">
          <PackagePlus size={16} /> Add New Part
        </Link>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-zinc-500">
            <tr>
              <th className="p-4 font-bold">Product</th>
              <th className="p-4 font-bold">SKU</th>
              <th className="p-4 font-bold">Price</th>
              <th className="p-4 font-bold">Stock</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {products.map((product) => (
              <tr key={product.id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-800 rounded overflow-hidden">
                    {product.image_urls?.[0] && <img src={product.image_urls[0]} className="object-cover w-full h-full" />}
                  </div>
                  <span className="font-bold">{product.name}</span>
                  {product.is_flash_sale && <span className="bg-red-600 text-[8px] px-1 rounded uppercase font-black italic">Sale</span>}
                </td>
                <td className="p-4 text-zinc-400 font-mono">{product.sku}</td>
                <td className="p-4 font-black italic text-red-500">R{product.price}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${product.stock_quantity > 5 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                    {product.stock_quantity} In Stock
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => deleteProduct(product.id)} className="text-red-500/50 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}