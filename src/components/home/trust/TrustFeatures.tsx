import { Truck, ShieldCheck, Headphones } from "lucide-react";

export default function TrustFeatures() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <FeatureCard 
        title="Free SA Delivery" 
        desc="For orders over R2,500" 
        icon={<Truck size={32} strokeWidth={1.5} />} 
      />
      <FeatureCard 
        title="Secure Payment" 
        desc="EFT, PayFast, and Credit Card ready" 
        icon={<ShieldCheck size={32} strokeWidth={1.5} />} 
      />
      <FeatureCard 
        title="Support 24/7" 
        desc="Local technical assistance team" 
        icon={<Headphones size={32} strokeWidth={1.5} />} 
      />
    </div>
  );
}

function FeatureCard({ title, desc, icon }: { title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl flex items-center gap-6 border border-zinc-200 shadow-sm hover:shadow-md transition-all cursor-default group">
      <div className="w-14 h-14 md:w-16 md:h-16 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-400 group-hover:text-red-600 group-hover:bg-red-50 transition-colors border border-zinc-100">
        {icon}
      </div>
      <div>
        <h4 className="font-black uppercase italic text-sm text-zinc-900 group-hover:text-red-600 transition-colors">{title}</h4>
        <p className="text-zinc-500 text-xs mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}