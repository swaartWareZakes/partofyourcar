// src/components/layout/navigation/TopBar.tsx
import { MapPin, Phone, Truck, ShieldCheck } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-[#0a0a0a] border-b border-white/10 text-white py-2.5">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-zinc-400">
        
        {/* Left: Utilities */}
        <div className="flex gap-6">
          <span className="flex items-center gap-1.5 hover:text-red-600 cursor-pointer transition-colors">
            <MapPin size={12} /> Store Locator
          </span>
          <span className="flex items-center gap-1.5 hover:text-red-600 cursor-pointer transition-colors">
            <Truck size={12} /> Track Order
          </span>
          <span className="hidden md:flex items-center gap-1.5 hover:text-red-600 cursor-pointer transition-colors">
            <ShieldCheck size={12} /> Buyer Protection
          </span>
        </div>

        {/* Right: Contact & Currency */}
        <div className="flex gap-6 mt-2 md:mt-0">
          <span className="flex items-center gap-1.5 text-white">
            <Phone size={12} className="text-red-600" /> +27 12 345 6789
          </span>
          <span className="hover:text-white cursor-pointer border-l border-white/10 pl-6 flex items-center gap-1">
            ZAR <span className="text-zinc-600">|</span> South Africa
          </span>
        </div>
      </div>
    </div>
  );
}