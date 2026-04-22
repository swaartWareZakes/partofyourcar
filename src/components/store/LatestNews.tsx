"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LatestNews() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchLatestPosts() {
      // Fetch only the 3 newest posts for the homepage
      const { data } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);
      
      if (data) setPosts(data);
      setLoading(false);
    }
    fetchLatestPosts();
  }, [supabase]);

  // Don't show the section if it's loading or if there are no posts
  if (loading) return null; 
  if (posts.length === 0) return null;

  return (
    <section className="py-16 bg-zinc-50 border-t border-zinc-200">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-zinc-900">
            Latest News From <span className="text-red-600">The Garage</span>
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link 
              href={`/blog/${post.slug}`} 
              key={post.id} 
              className="bg-white group cursor-pointer border border-zinc-200 hover:shadow-xl transition-all flex flex-col rounded-sm overflow-hidden"
            >
              <div className="h-48 md:h-56 overflow-hidden relative bg-zinc-100 shrink-0 border-b border-zinc-100">
                {post.cover_image ? (
                  <img 
                    src={post.cover_image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-300 font-black uppercase tracking-widest text-xl italic">
                    POYC News
                  </div>
                )}
                <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black uppercase px-2.5 py-1 tracking-widest shadow-md">
                  News
                </span>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex gap-4 text-[10px] uppercase font-bold text-zinc-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-red-500" /> 
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={12} className="text-red-500" /> Admin
                  </span>
                </div>
                
                <h3 className="text-lg font-black uppercase italic tracking-tight leading-tight text-zinc-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-3">
                  {post.title}
                </h3>
                
                <p className="text-sm text-zinc-500 line-clamp-2 mb-6 flex-1 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto text-[10px] font-black uppercase tracking-widest text-zinc-900 flex items-center gap-2 border-t border-zinc-100 pt-4 group-hover:text-red-600 transition-colors">
                  Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link 
            href="/blog" 
            className="inline-block bg-black text-white px-8 py-3.5 font-black uppercase italic tracking-widest hover:bg-red-600 transition-colors rounded-sm text-xs shadow-xl shadow-black/10"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}