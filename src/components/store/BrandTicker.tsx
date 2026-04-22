"use client";

// Simple marquee for brands. 
// In a real app, you'd use SVGs for these logos.
const brands = [
  "Brembo", "Bilstein", "Hella", "Bosch", "K&N", 
  "EBC Brakes", "Liqui Moly", "Garrett", "Ferodo"
];

export default function BrandTicker() {
  return (
    <div className="border-y border-zinc-200 bg-zinc-50 overflow-hidden py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, i) => (
            <span key={i} className="text-2xl font-black uppercase italic text-zinc-400 hover:text-red-600 cursor-pointer transition-colors">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}