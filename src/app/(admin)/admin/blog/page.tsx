"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { uploadImage } from "@/lib/actions/storage";
import { Plus, Trash2, Edit, Save, X, Image as ImageIcon } from "lucide-react";

export default function BlogAdmin() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const supabase = createClient();

  const [formData, setFormData] = useState({ id: "", title: "", slug: "", excerpt: "", content: "", cover_image: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
    if (data) setPosts(data);
    setLoading(false);
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = formData.cover_image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile, 'banners');
      }

      const postPayload = {
        title: formData.title,
        slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        excerpt: formData.excerpt,
        content: formData.content,
        cover_image: imageUrl
      };

      if (formData.id) {
        await supabase.from('posts').update(postPayload).eq('id', formData.id);
      } else {
        await supabase.from('posts').insert([postPayload]);
      }

      setIsEditing(false);
      fetchPosts();
    } catch (error: any) {
      alert("Error saving post: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    await supabase.from('posts').delete().eq('id', id);
    fetchPosts();
  };

  const openEditor = (post: any = null) => {
    if (post) {
      setFormData(post);
    } else {
      setFormData({ id: "", title: "", slug: "", excerpt: "", content: "", cover_image: "" });
    }
    setImageFile(null);
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <form onSubmit={handleSave} className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-white/10 pb-6">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            {formData.id ? "Edit Post" : "New Post"}
          </h2>
          <div className="flex gap-4">
            <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 border border-white/10 text-zinc-400 hover:text-white text-xs font-bold uppercase transition-all flex items-center gap-2">
              <X size={14} /> Cancel
            </button>
            <button type="submit" disabled={loading} className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-black uppercase italic tracking-widest transition-all disabled:opacity-50 flex items-center gap-2">
              {loading ? "Saving..." : <><Save size={18}/> Save Post</>}
            </button>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 p-8 rounded-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Title</label>
              <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black border border-white/10 p-4 rounded text-white outline-none focus:border-red-600" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Slug (URL)</label>
              <input value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} placeholder="auto-generated-if-empty" className="w-full bg-black border border-white/10 p-4 rounded text-white outline-none focus:border-red-600 font-mono" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Cover Image</label>
            <div className="flex items-center gap-4">
              {formData.cover_image && !imageFile && (
                <img src={formData.cover_image} alt="Cover" className="h-16 w-32 object-cover rounded border border-white/10" />
              )}
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-black file:uppercase file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 transition-all cursor-pointer" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Excerpt (Short Summary)</label>
            <textarea value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} rows={2} className="w-full bg-black border border-white/10 p-4 rounded text-white outline-none focus:border-red-600" />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Full Content</label>
            <textarea required value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} rows={12} className="w-full bg-black border border-white/10 p-4 rounded text-white outline-none focus:border-red-600" />
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">Blog & News</h2>
        <button onClick={() => openEditor()} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold text-xs uppercase flex items-center gap-2 transition-all">
          <Plus size={16} /> New Post
        </button>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-x-auto shadow-2xl">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-zinc-500">
            <tr>
              <th className="p-5">Post Title</th>
              <th className="p-5">Date</th>
              <th className="p-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {posts.length === 0 ? (
              <tr><td colSpan={3} className="p-8 text-center text-zinc-500 italic">No posts found.</td></tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 flex items-center gap-4">
                    <div className="w-16 h-10 bg-black rounded border border-white/10 overflow-hidden flex items-center justify-center">
                      {post.cover_image ? <img src={post.cover_image} className="w-full h-full object-cover" /> : <ImageIcon size={16} className="text-zinc-600"/>}
                    </div>
                    <div>
                      <p className="font-bold text-white line-clamp-1">{post.title}</p>
                      <p className="text-[10px] text-zinc-500 mt-1 font-mono">/{post.slug}</p>
                    </div>
                  </td>
                  <td className="p-5 text-zinc-400 text-xs">{new Date(post.created_at).toLocaleDateString()}</td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEditor(post)} className="p-2 text-zinc-400 hover:text-white transition-colors"><Edit size={16}/></button>
                      <button onClick={() => deletePost(post.id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}