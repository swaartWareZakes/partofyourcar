"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import Link from "next/link";
import { Calendar, ChevronRight } from "lucide-react";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) setPosts(data);
      setLoading(false);
    }
    fetchPosts();
  }, [supabase]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-zinc-900">
          The <span className="text-red-600">Redline</span> Blog
        </h1>
        <p className="text-zinc-500 mt-4 text-sm leading-relaxed">
          Tuning guides, product reviews, and the latest news from the South African automotive scene.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1,2,3].map(i => <div key={i} className="h-80 bg-zinc-50 animate-pulse rounded-sm border border-zinc-100"></div>)}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 text-zinc-500 font-bold uppercase tracking-widest text-xs">No articles published yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.id} className="group bg-white border border-zinc-200 rounded-sm overflow-hidden hover:shadow-xl transition-all flex flex-col">
              <div className="aspect-[16/10] overflow-hidden relative bg-zinc-100">
                {post.cover_image && (
                  <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-600 mb-3">
                  <Calendar size={12} /> {new Date(post.created_at).toLocaleDateString()}
                </div>
                <h2 className="text-xl font-black uppercase italic tracking-tighter text-zinc-900 mb-3 group-hover:text-red-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-zinc-500 text-sm line-clamp-3 mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="text-[10px] font-black uppercase tracking-widest text-zinc-900 flex items-center gap-2 border-t border-zinc-100 pt-4 mt-auto">
                  Read Article <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}