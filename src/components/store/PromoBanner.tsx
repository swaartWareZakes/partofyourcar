import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="relative h-[400px] flex items-center overflow-hidden my-16 group">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2000&auto=format&fit=crop" 
          alt="Car Care" 
          className="w-full h-full object-cover brightness-[0.6] group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex justify-between items-center">
        <div className="max-w-xl text-white">
          <span className="text-red-500 font-bold uppercase tracking-widest text-xs mb-2 block">
            Limited Time Offer
          </span>
          <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-6 leading-none">
            Car Washing <br/> and Care Points
          </h2>
          <p className="text-zinc-300 text-sm mb-8 leading-relaxed max-w-md">
            Premium detailing products for the ultimate shine. Get your vehicle looking showroom ready with our new line of ceramic coatings and polishes.
          </p>
          <Link href="/catalogue" className="bg-red-600 text-white px-8 py-4 font-black uppercase italic tracking-widest hover:bg-white hover:text-red-600 transition-colors inline-block rounded-sm">
            Shop Care Products
          </Link>
        </div>
      </div>
    </section>
  );
}