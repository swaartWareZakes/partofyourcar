"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function SinglePostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchPost() {
      const { data } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (data) setPost(data);
      setLoading(false);
    }
    if (slug) fetchPost();
  }, [slug, supabase]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold uppercase tracking-widest text-xs text-zinc-500">Loading Article...</div>;
  if (!post) return <div className="min-h-screen flex items-center justify-center font-bold uppercase tracking-widest text-xs text-red-600">Article Not Found</div>;

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="relative h-[40vh] md:h-[60vh] bg-zinc-900 flex items-end">
        {post.cover_image && (
          <img src={post.cover_image} alt={post.title} className="absolute inset-0 w-full h-full object-cover opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10 pb-12">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-300 hover:text-white transition-colors mb-6">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          <h1 className="text-4xl md:text-6xl max-w-4xl font-black uppercase italic tracking-tighter text-white leading-[1.1]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 mt-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
            <span className="flex items-center gap-2"><Calendar size={14} className="text-red-500"/> {new Date(post.created_at).toLocaleDateString()}</span>
            <span className="flex items-center gap-2"><User size={14} className="text-red-500"/> Admin Team</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {post.excerpt && (
          <p className="text-xl text-zinc-500 italic mb-10 pb-10 border-b border-zinc-200 font-medium">
            {post.excerpt}
          </p>
        )}
        
        {/* Render whitespace properly for the prototype */}
        <div className="prose prose-zinc max-w-none">
          <p className="whitespace-pre-wrap leading-relaxed text-zinc-800 text-lg">
            {post.content}
          </p>
        </div>
      </div>
    </article>
  );
}