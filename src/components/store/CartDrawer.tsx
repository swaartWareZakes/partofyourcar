"use client";
import { X, Trash2, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <>
      {/* Overlay */}
      <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      
      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 z-[101] transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} border-l border-white/10 flex flex-col`}>
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-black uppercase italic tracking-tighter">Your Garage <span className="text-red-600">(2)</span></h2>
          <X className="cursor-pointer hover:text-red-500" onClick={onClose} />
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {/* Item Placeholder */}
          <div className="flex gap-4 group">
            <div className="w-20 h-20 bg-zinc-900 rounded border border-white/5 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1486001020248-4232f7ff035d?q=80&w=200" className="object-cover" alt="part" />
            </div>
            <div className="flex-grow">
              <h4 className="text-sm font-bold uppercase tracking-tight">Brembo Brake Pads</h4>
              <p className="text-xs text-zinc-500 italic">Compatible: BMW M3 (2018-2022)</p>
              <div className="flex justify-between items-center mt-2">
                <span className="font-black text-red-600 italic">R1,250</span>
                <Trash2 className="w-4 h-4 text-zinc-700 hover:text-red-500 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/5 bg-black/50">
          <div className="flex justify-between mb-4">
            <span className="text-zinc-500 uppercase text-xs font-bold">Subtotal</span>
            <span className="font-black text-xl italic">R2,500</span>
          </div>
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 uppercase italic tracking-tighter flex items-center justify-center gap-2 group">
            Checkout Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </>
  );
}