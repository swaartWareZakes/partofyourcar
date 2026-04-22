"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Search, Heart, ShoppingCart, User, Menu, ChevronDown, X, Bot } from "lucide-react";
import TopBar from "./TopBar"; 
import { useCartStore } from "@/lib/store/cartStore"; 
import { createClient } from "@/lib/supabase/browser"; 

export default function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const supabase = createClient();
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setIsLoggedIn(true);
        const fullName = session.user.user_metadata?.full_name;
        if (fullName) setUserName(fullName.split(" ")[0]);
      } else {
        setIsLoggedIn(false);
      }
    }
    checkAuth();
  }, [supabase]);

  const itemCount = useCartStore((state) => state.getItemCount());
  const cartTotal = useCartStore((state) => state.getTotal());

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalogue?search=${encodeURIComponent(searchQuery)}`);
      setIsMenuOpen(false); // Close menu on mobile search
    }
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Catalogue", href: "/catalogue" },
    { label: "AI Mechanic", href: "/ai-mechanic", isSpecial: true },
    { label: "Deals", href: "/deals" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="w-full bg-white relative z-50">
      <TopBar />

      <div className="border-b border-zinc-100">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="text-xl md:text-2xl font-black uppercase tracking-tighter flex items-center gap-1">
            PART<span className="text-red-600">OF</span>YOURCAR
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-zinc-800">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-2 transition-colors flex items-center gap-1.5 ${
                  item.isSpecial ? "text-red-600 hover:text-red-700" : "hover:text-red-600"
                } ${pathname === item.href && !item.isSpecial ? "text-red-600" : ""}`}
              >
                {item.isSpecial && <Bot size={14} />}
                {item.label}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Actions (Icons + Hamburger) */}
          <div className="flex items-center gap-4 lg:hidden">
            <Link href="/cart" className="relative text-zinc-800">
              <ShoppingCart size={20} />
              {isMounted && itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button className="p-2 -mr-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-200 shadow-xl flex flex-col z-50">
          <div className="p-4 border-b border-zinc-100">
            <form onSubmit={handleSearch} className="flex w-full items-center border border-zinc-200 focus-within:border-red-600 rounded-sm overflow-hidden bg-zinc-50">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search parts..."
                className="flex-1 px-4 py-3 bg-transparent text-sm outline-none placeholder:text-zinc-400"
              />
              <button type="submit" className="px-4 text-zinc-400">
                <Search size={18} />
              </button>
            </form>
          </div>
          <nav className="flex flex-col">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-6 py-4 border-b border-zinc-50 text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
                  item.isSpecial ? "text-red-600" : "text-zinc-800"
                }`}
              >
                {item.isSpecial && <Bot size={16} />}
                {item.label}
              </Link>
            ))}
            <Link 
              href={isLoggedIn ? "/account" : "/auth"} 
              onClick={() => setIsMenuOpen(false)}
              className="px-6 py-4 text-xs font-black uppercase tracking-widest text-zinc-800 bg-zinc-50 flex items-center gap-2"
            >
              <User size={16} className={isLoggedIn ? "text-red-600" : "text-zinc-400"} />
              {isMounted && isLoggedIn ? `My Garage (${userName})` : "Login / Join"}
            </Link>
          </nav>
        </div>
      )}

      {/* Desktop Search & Actions Row (Hidden on Mobile) */}
      <div className="hidden lg:block border-b border-zinc-100 shadow-sm bg-white sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <div className="relative group">
            <button className="flex items-center gap-3 px-6 py-3.5 bg-zinc-900 text-white rounded-sm text-[11px] font-black uppercase tracking-widest hover:bg-red-600 transition-colors">
              <Menu size={16} /> Browse Categories
            </button>
          </div>

          <form onSubmit={handleSearch} className="flex-1 w-full flex items-center border-2 border-zinc-100 focus-within:border-red-600 rounded-sm overflow-hidden bg-zinc-50 transition-colors">
            <div className="flex items-center px-4 border-r border-zinc-200 h-full bg-white">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2">All Parts <ChevronDown size={12} /></span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by part name, SKU, or vehicle..."
              className="flex-1 px-4 py-3 bg-transparent text-sm outline-none placeholder:text-zinc-400 font-medium"
            />
            <button type="submit" className="px-6 py-3 text-zinc-400 hover:text-red-600 transition-colors">
              <Search size={20} />
            </button>
          </form>

          <div className="flex items-center gap-6 ml-4">
            <Link href={isLoggedIn ? "/account" : "/auth"} className="flex items-center gap-3 group cursor-pointer">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isLoggedIn ? 'bg-red-600 text-white' : 'bg-zinc-100 text-zinc-400 group-hover:bg-zinc-200'}`}>
                <User size={18} />
              </div>
              <div className="leading-none">
                <p className={`text-[9px] font-bold uppercase mb-1 transition-colors ${isLoggedIn ? 'text-zinc-500 group-hover:text-red-600' : 'text-zinc-400'}`}>
                  {isMounted && isLoggedIn && userName ? `Hi, ${userName}` : "Account"}
                </p>
                <p className={`text-[11px] font-black uppercase ${isLoggedIn ? 'text-zinc-900' : 'text-zinc-900'}`}>
                  {isMounted ? (isLoggedIn ? "My Garage" : "Login / Join") : "Loading..."}
                </p>
              </div>
            </Link>

            <div className="h-8 w-px bg-zinc-200 block"></div>

            <div className="flex items-center gap-4">
              <Link href="/wishlist" className="relative group">
                <Heart size={22} className="text-zinc-800 group-hover:text-red-600 transition-colors" />
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">0</span>
              </Link>
              
              <Link href="/cart" className="relative group flex items-center gap-2">
                <div className="relative">
                  <ShoppingCart size={22} className="text-zinc-800 group-hover:text-red-600 transition-colors" />
                  {isMounted && itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in">
                      {itemCount}
                    </span>
                  )}
                </div>
                <div className="text-right leading-none">
                  <p className="text-[9px] font-bold uppercase text-zinc-400 mb-1">My Cart</p>
                  <p className="text-[11px] font-black uppercase text-zinc-900">
                    R{isMounted ? cartTotal.toLocaleString("en-ZA", { minimumFractionDigits: 2 }) : "0.00"}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}