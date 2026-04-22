import { Disc, Zap, Waves, Speaker } from 'lucide-react';

const categories = [
  { name: 'Brake Systems', icon: Disc, count: '240 Products' },
  { name: 'Suspension', icon: Zap, count: '180 Products' },
  { name: 'Engine Oil', icon: Waves, count: '95 Products' },
  { name: 'Audio Systems', icon: Speaker, count: '120 Products' },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 container mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => {
          // Rename to capital 'Icon' so we can use it as a component
          const Icon = cat.icon; 
          
          return (
            <div key={cat.name} className="group p-8 bg-zinc-900/50 border border-white/5 hover:border-red-600/40 transition-all cursor-pointer">
              <div className="text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                {/* Now you can pass props directly like a normal component */}
                <Icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold uppercase italic tracking-tighter text-white">
                {cat.name}
              </h3>
              <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">
                {cat.count}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}