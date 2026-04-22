export default function Footer() {
    return (
      <footer className="bg-black border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-black italic uppercase">Part<span className="text-red-600">Of</span>YourCar</h2>
            <p className="text-zinc-500 mt-4 max-w-sm text-sm leading-relaxed">
              South Africa's premier destination for high-end automotive parts and performance upgrades. 
              Quality guaranteed, track-tested.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase text-xs tracking-[0.2em] mb-6 text-white">Company</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="hover:text-red-500 cursor-pointer">Our Story</li>
              <li className="hover:text-red-500 cursor-pointer">Locations</li>
              <li className="hover:text-red-500 cursor-pointer">Contact</li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-bold uppercase text-xs tracking-[0.2em] mb-6 text-white">Support</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="hover:text-red-500 cursor-pointer">Shipping Policy</li>
              <li className="hover:text-red-500 cursor-pointer">Returns</li>
              <li className="hover:text-red-500 cursor-pointer">FAQ</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-zinc-600">
          <p>© 2026 Part Of Your Car. All Rights Reserved.</p>
          <div className="flex gap-8">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    );
  }