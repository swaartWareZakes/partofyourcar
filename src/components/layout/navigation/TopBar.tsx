import { MapPin, Phone, Truck, ShieldCheck } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-[#0a0a0a] border-b border-white/10 text-white py-2">
      <div className="container mx-auto px-4 flex justify-between items-center text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-zinc-400">
        
        {/* Left: Utilities */}
        <div className="flex gap-4 md:gap-6">
          <span className="flex items-center gap-1 hover:text-red-600 cursor-pointer transition-colors">
            <MapPin size={10} className="md:w-3 md:h-3" /> <span className="hidden sm:inline">Store Locator</span>
          </span>
          <span className="flex items-center gap-1 hover:text-red-600 cursor-pointer transition-colors">
            <Truck size={10} className="md:w-3 md:h-3" /> Track Order
          </span>
          <span className="hidden md:flex items-center gap-1.5 hover:text-red-600 cursor-pointer transition-colors">
            <ShieldCheck size={12} /> Buyer Protection
          </span>
        </div>

        {/* Right: Contact & Currency */}
        <div className="flex gap-4 md:gap-6">
          <span className="flex items-center gap-1 text-white">
            <Phone size={10} className="text-red-600 md:w-3 md:h-3" /> <span className="hidden sm:inline">+27 12 345 6789</span>
          </span>
          <span className="hover:text-white cursor-pointer sm:border-l border-white/10 sm:pl-4 md:pl-6 flex items-center gap-1">
            ZAR <span className="hidden sm:inline text-zinc-600">|</span> <span className="hidden sm:inline">South Africa</span>
          </span>
        </div>
      </div>
    </div>
  );
}