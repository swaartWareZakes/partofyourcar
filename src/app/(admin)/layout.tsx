"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Image as ImageIcon,
  Settings,
  Users,
  Truck,
  Menu,
  X,
  FileText // <--- ADD THIS IMPORT
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/80 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0a0a0a] border-r border-white/10 p-6 flex flex-col gap-8 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <div className="text-xl font-black italic uppercase tracking-tighter">
            PART<span className="text-red-600">ADMIN</span>
          </div>
          <button className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          <AdminNavLink href="/dashboard" icon={<LayoutDashboard size={18} />} label="Overview" onClick={() => setIsSidebarOpen(false)} />
          <AdminNavLink href="/inventory" icon={<Package size={18} />} label="Inventory" onClick={() => setIsSidebarOpen(false)} />
          <AdminNavLink href="/admin/content" icon={<ImageIcon size={18} />} label="Site Content" onClick={() => setIsSidebarOpen(false)} />
          
          {/* NEW BLOG LINK */}
          <AdminNavLink href="/admin/blog" icon={<FileText size={18} />} label="Blog & News" onClick={() => setIsSidebarOpen(false)} />
          
          <AdminNavLink href="/orders" icon={<Truck size={18} />} label="Orders" onClick={() => setIsSidebarOpen(false)} />
          <AdminNavLink href="/admin/users" icon={<Users size={18} />} label="Customers" onClick={() => setIsSidebarOpen(false)} />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <AdminNavLink href="/settings" icon={<Settings size={18} />} label="Settings" onClick={() => setIsSidebarOpen(false)} />
        </div>
      </aside>

      <main className="flex-1 bg-black/20 overflow-y-auto flex flex-col h-screen">
        <header className="h-16 shrink-0 border-b border-white/5 flex items-center justify-between px-4 lg:px-8 bg-black/40 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 className="text-xs md:text-sm font-bold uppercase tracking-widest text-zinc-400">
              Management Console
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs font-bold shrink-0">
            JD
          </div>
        </header>
        <div className="p-4 lg:p-8 flex-1 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}

function AdminNavLink({ href, icon, label, onClick }: any) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-all text-sm font-medium">
      {icon} {label}
    </Link>
  );
}