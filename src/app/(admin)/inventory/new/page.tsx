"use client";
import { useState, useMemo, useEffect } from 'react';
import { createClient } from '@/lib/supabase/browser'; 
import { uploadImage } from '@/lib/actions/storage';
import { useRouter } from 'next/navigation';
import { Save, Upload, CheckCircle2, X, ListFilter } from 'lucide-react';

export default function NewProductPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [categories, setCategories] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    sku: '',
    stock: '0',
    category_id: '', // New linked field
    is_flash_sale: false,
    discount_percent: '0'
  });

  // Fetch real categories for the dropdown
  useEffect(() => {
    async function fetchCats() {
      const { data } = await supabase.from('categories').select('*');
      if (data) setCategories(data);
    }
    fetchCats();
  }, [supabase]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.sku) {
      alert("Required: Name, Price, and SKU");
      return;
    }

    setLoading(true);
    try {
      let uploadedImageUrl = "";
      if (imageFile) {
        uploadedImageUrl = await uploadImage(imageFile, 'products');
      }

      const { error } = await supabase
        .from('products')
        .insert([{
          name: formData.name,
          description: formData.description || null,
          price: parseFloat(formData.price),
          sku: formData.sku,
          stock_quantity: parseInt(formData.stock),
          category_id: formData.category_id || null, // Link to category
          is_flash_sale: formData.is_flash_sale,
          discount_percent: parseInt(formData.discount_percent),
          image_urls: uploadedImageUrl ? [uploadedImageUrl] : []
        }]);

      if (error) throw error;
      alert("🚀 Part added to inventory successfully!");
      router.push('/inventory');
      router.refresh();
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-center border-b border-white/10 pb-6">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">Add New Part</h2>
          <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">Populate the digital catalogue</p>
        </div>
        <div className="flex gap-4">
          <button type="button" onClick={() => router.back()} className="px-6 py-3 border border-white/10 text-zinc-400 hover:text-white text-xs font-bold uppercase transition-all flex items-center gap-2">
            <X size={14} /> Cancel
          </button>
          <button type="submit" disabled={loading} className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-black uppercase italic tracking-widest transition-all disabled:opacity-50 flex items-center gap-2">
            {loading ? "Uploading..." : <><Save size={18}/> Save Product</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="space-y-6">
          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/5 shadow-xl">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 block mb-6 text-center">Product Visual</label>
            <input type="file" id="img" hidden accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            <label htmlFor="img" className="aspect-square bg-black border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-red-600/50 transition-all group overflow-hidden">
              {imageFile ? (
                <div className="text-center p-4">
                  <CheckCircle2 className="text-green-500 mx-auto mb-2" size={32} />
                  <p className="text-[10px] font-bold text-zinc-400 truncate w-32">{imageFile.name}</p>
                </div>
              ) : (
                <>
                  <Upload size={32} className="text-zinc-700 group-hover:text-red-500 mb-2 transition-colors" />
                  <span className="text-[10px] font-black uppercase text-zinc-600 group-hover:text-white text-center px-4">Upload Transparent PNG</span>
                </>
              )}
            </label>
          </div>

          <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
               <label className="text-[10px] font-bold uppercase text-zinc-500">Flash Sale Active</label>
               <input type="checkbox" className="accent-red-600 h-4 w-4" checked={formData.is_flash_sale} onChange={e => setFormData({...formData, is_flash_sale: e.target.checked})} />
            </div>
            {formData.is_flash_sale && (
              <div>
                <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">Discount Percentage (%)</label>
                <input type="number" value={formData.discount_percent} onChange={e => setFormData({...formData, discount_percent: e.target.value})} className="w-full bg-black border border-white/10 p-3 rounded text-white outline-none focus:border-red-600" />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="bg-zinc-900 p-8 rounded-2xl border border-white/5 space-y-6">
              <div>
                <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">Part Name</label>
                <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Brembo Carbon-Ceramic Brake Pad" className="w-full bg-black border border-white/10 p-4 rounded-xl text-white font-bold outline-none focus:border-red-600 text-lg" />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={`Short description...\n\nFull description...`}
                  rows={6}
                  className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600 resize-none"
                />
                <p className="text-[10px] text-zinc-500 mt-2">
                  Tip: Put short description first, leave a blank line, then full details.
                </p>
              </div>

              

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2 text-red-500">Price (ZAR)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-black border border-white/10 p-4 rounded-xl text-white font-black italic outline-none focus:border-red-600" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">Category</label>
                  <select 
                    value={formData.category_id} 
                    onChange={e => setFormData({...formData, category_id: e.target.value})}
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600 appearance-none"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">Internal SKU</label>
                  <input value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600" />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-zinc-500 block mb-2">Stock Level</label>
                  <input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600" />
                </div>
              </div>
           </div>
        </div>
      </div>
    </form>
  );
}