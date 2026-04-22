"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { uploadImage } from "@/lib/actions/storage";
import { Image as ImageIcon, Plus, Trash2, Save, Link2 } from "lucide-react";

type Banner = {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  priority: number;
};

type ProductLite = {
  id: string;
  name: string;
  price: number;
  image_urls: string[] | null;
  created_at: string;
};

const HERO_FALLBACK_IMAGE =
  "https://automize.risingbamboo.com/wp-content/uploads/2023/11/layer-1.png";

function productIdFromLink(linkUrl: string | null) {
  if (!linkUrl) return "";
  const m = linkUrl.match(/^\/product\/([a-f0-9-]+)$/i);
  return m?.[1] ?? "";
}

export default function ContentManager() {
  const supabase = useMemo(() => createClient(), []);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [products, setProducts] = useState<ProductLite[]>([]);
  const [loading, setLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  useEffect(() => {
    void boot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function boot() {
    setLoading(true);
    try {
      const [bannersRes, productsRes] = await Promise.all([
        supabase
          .from("site_banners")
          .select("id,title,subtitle,image_url,link_url,is_active,priority")
          .order("priority", { ascending: true }),
        supabase
          .from("products")
          .select("id,name,price,image_urls,created_at")
          .order("created_at", { ascending: false })
          .limit(200),
      ]);

      setBanners((bannersRes.data || []) as Banner[]);
      setProducts((productsRes.data || []) as ProductLite[]);
    } finally {
      setLoading(false);
    }
  }

  function patchBanner(id: string, patch: Partial<Banner>) {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }

  async function addBanner() {
    setLoading(true);
    try {
      const nextPriority =
        banners.length > 0 ? Math.max(...banners.map((b) => b.priority || 0)) + 1 : 1;

      const { data, error } = await supabase
        .from("site_banners")
        .insert([
          {
            title: "New Hero Title",
            subtitle: "Short subtitle",
            image_url: HERO_FALLBACK_IMAGE,
            link_url: "/catalogue",
            is_active: true,
            priority: nextPriority,
          },
        ])
        .select("id,title,subtitle,image_url,link_url,is_active,priority")
        .single();

      if (error) throw error;
      if (data) setBanners((prev) => [...prev, data as Banner].sort((a, b) => a.priority - b.priority));
    } catch (e: any) {
      alert(e?.message || "Failed to add banner");
    } finally {
      setLoading(false);
    }
  }

  async function replaceImage(bannerId: string) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = async (e: any) => {
      const file: File | undefined = e?.target?.files?.[0];
      if (!file) return;

      setUploadingId(bannerId);
      try {
        const url = await uploadImage(file, "banners");
        patchBanner(bannerId, { image_url: url });
      } catch (err: any) {
        alert(err?.message || "Upload failed");
      } finally {
        setUploadingId(null);
      }
    };

    input.click();
  }

  async function saveBanner(banner: Banner) {
    setSavingId(banner.id);
    try {
      const { error } = await supabase
        .from("site_banners")
        .update({
          title: banner.title,
          subtitle: banner.subtitle,
          image_url: banner.image_url,
          link_url: banner.link_url,
          is_active: banner.is_active,
          priority: banner.priority,
        })
        .eq("id", banner.id);

      if (error) throw error;

      // re-sort after priority change
      setBanners((prev) => [...prev].sort((a, b) => a.priority - b.priority));
    } catch (e: any) {
      alert(e?.message || "Save failed");
    } finally {
      setSavingId(null);
    }
  }

  async function deleteBanner(id: string) {
    if (!confirm("Delete this hero banner?")) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("site_banners").delete().eq("id", id);
      if (error) throw error;
      setBanners((prev) => prev.filter((b) => b.id !== id));
    } catch (e: any) {
      alert(e?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            Storefront CMS
          </h2>
          <p className="text-zinc-500 text-xs uppercase tracking-widest mt-1">
            Hero slider banners (image + text + link-to-product)
          </p>
        </div>

        <button
          onClick={addBanner}
          disabled={loading}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded font-black uppercase italic text-xs flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <Plus size={16} />
          {loading ? "Working..." : "Add New Hero"}
        </button>
      </div>

      {loading && !banners.length ? (
        <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-10 text-zinc-500 text-sm">
          Loading…
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {banners.map((banner) => {
            const selectedProductId = productIdFromLink(banner.link_url);
            const isSaving = savingId === banner.id;
            const isUploading = uploadingId === banner.id;

            return (
              <div
                key={banner.id}
                className="bg-zinc-900 border border-white/5 rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Preview */}
                <div className="relative aspect-[21/9] border-b border-white/5">
                  <img
                    src={banner.image_url || HERO_FALLBACK_IMAGE}
                    className="object-cover w-full h-full brightness-50"
                    alt={banner.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute inset-0 p-8 flex items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <p className="text-[11px] font-black uppercase tracking-widest text-red-500">
                        Preview
                      </p>
                      <p className="mt-2 text-3xl font-black italic uppercase tracking-tighter text-white">
                        {banner.title}
                      </p>
                      <p className="text-zinc-300 mt-1">{banner.subtitle || ""}</p>
                      <p className="mt-4 text-[10px] uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                        <Link2 size={14} />
                        {banner.link_url || "(no link)"}
                      </p>
                    </div>

                    <button
                      onClick={() => replaceImage(banner.id)}
                      disabled={isUploading}
                      className="bg-black/60 hover:bg-black text-white px-5 py-3 rounded-lg border border-white/10 text-[11px] font-black uppercase tracking-widest transition-all disabled:opacity-50"
                    >
                      {isUploading ? "Uploading..." : "Replace Image"}
                    </button>
                  </div>
                </div>

                {/* Editor */}
                <div className="p-8 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
                        Title (big text)
                      </label>
                      <input
                        value={banner.title}
                        onChange={(e) => patchBanner(banner.id, { title: e.target.value })}
                        className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600"
                        placeholder="e.g. Brakes System"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
                        Subtitle (small text)
                      </label>
                      <input
                        value={banner.subtitle || ""}
                        onChange={(e) =>
                          patchBanner(banner.id, { subtitle: e.target.value || null })
                        }
                        className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600"
                        placeholder="e.g. Factory for SUV"
                      />
                    </div>
                  </div>

                  {/* Link to product dropdown */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
                        Link to Product (recommended)
                      </label>
                      <select
                        value={selectedProductId}
                        onChange={(e) => {
                          const productId = e.target.value;
                          patchBanner(banner.id, {
                            link_url: productId ? `/product/${productId}` : "/catalogue",
                          });
                        }}
                        className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600"
                      >
                        <option value="">(No product) → /catalogue</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} — R{Number(p.price).toFixed(2)}
                          </option>
                        ))}
                      </select>

                      <p className="mt-2 text-[10px] uppercase tracking-widest text-zinc-600">
                        Selecting a product auto-sets link_url to /product/&lt;id&gt;
                      </p>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
                        Priority (sort order)
                      </label>
                      <input
                        type="number"
                        value={banner.priority}
                        onChange={(e) =>
                          patchBanner(banner.id, { priority: Number(e.target.value || 0) })
                        }
                        className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  {/* Advanced: manual URL + active toggle */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
                    <div className="lg:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block mb-2">
                        Link URL (advanced override)
                      </label>
                      <input
                        value={banner.link_url || ""}
                        onChange={(e) =>
                          patchBanner(banner.id, { link_url: e.target.value || null })
                        }
                        className="w-full bg-black border border-white/10 p-4 rounded-xl text-white outline-none focus:border-red-600"
                        placeholder="/product/<id> or /catalogue"
                      />
                    </div>

                    <label className="flex items-center gap-3 bg-black border border-white/10 p-4 rounded-xl cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="accent-red-600 h-4 w-4"
                        checked={banner.is_active}
                        onChange={(e) =>
                          patchBanner(banner.id, { is_active: e.target.checked })
                        }
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-300">
                        Shown on store
                      </span>
                    </label>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => deleteBanner(banner.id)}
                      className="text-red-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-red-400 transition"
                      type="button"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>

                    <button
                      onClick={() => saveBanner(banner)}
                      disabled={isSaving}
                      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-black uppercase italic tracking-widest transition-all disabled:opacity-50 flex items-center gap-2"
                      type="button"
                    >
                      <Save size={16} />
                      {isSaving ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {!banners.length && (
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-10 text-zinc-500 text-sm flex items-center gap-3">
              <ImageIcon className="text-zinc-700" />
              No hero banners yet. Click “Add New Hero”.
            </div>
          )}
        </div>
      )}
    </div>
  );
}