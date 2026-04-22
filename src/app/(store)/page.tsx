import { Zap } from "lucide-react";
import VerticalSidebar from "@/components/layout/VerticalSidebar";
import FlashSale from "@/components/store/FlashSale";
import BrandTicker from "@/components/store/BrandTicker";      
import CategoryShowcase from "@/components/store/CategoryShowcase"; 
import PromoBanner from "@/components/store/PromoBanner";      
import LatestNews from "@/components/store/LatestNews";        
import HeroSlider from "@/components/home/hero/HeroSlider";
import TrustFeatures from "@/components/home/trust/TrustFeatures";
import ProductGrid from "@/components/home/sales/ProductGrid";
import ServiceShowcase from "@/components/home/services/ServiceShowcase"; 
import AiAdvisor from "@/components/ui/AiAdvisor"; 

export default function HomePage() {
  return (
    <div className="bg-white overflow-x-hidden">
      <main className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex gap-8 items-start">
          
          {/* Left Sidebar (Desktop Only) */}
          <div className="w-72 shrink-0 hidden lg:block sticky top-24 self-start">
            <VerticalSidebar />
            
            {/* Weekly Deal Banner (Sidebar) */}
            <div className="mt-6 bg-zinc-950 text-white p-6 rounded-sm text-center relative overflow-hidden group cursor-pointer shadow-lg">
               <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <Zap className="mx-auto text-red-600 mb-3 group-hover:scale-110 transition-transform" size={32} fill="currentColor" />
               <h3 className="font-black italic uppercase text-xl tracking-tight relative z-10">Weekly Deals</h3>
               <p className="text-xs text-zinc-400 mt-2 relative z-10 font-medium">Save up to 50% on performance parts.</p>
               <button className="mt-4 w-full bg-white text-black text-[10px] font-black uppercase py-2 rounded-sm hover:bg-red-600 hover:text-white transition-colors relative z-10">
                 Check Offers
               </button>
            </div>
          </div>

          {/* Right Main Content */}
          <div className="flex-1 space-y-10 md:space-y-16 pb-10 w-full max-w-full">
            
            {/* 1. Hero Section */}
            <HeroSlider />
            
            {/* 2. Trust Features (Delivery, Payment, Support) */}
            <TrustFeatures />

            {/* Partner Services (Lub Motor & Vuka Darkie) */}
            <ServiceShowcase />

            {/* 3. Flash Sale */}
            <FlashSale />

            {/* 4. Brand Ticker (Scrolling Logos) */}
            <BrandTicker />

            {/* 5. Trending Parts (Category Showcase) */}
            <CategoryShowcase title="Trending Parts" tag="trending" />

            {/* 6. Promo Banner (Parallax/Image) */}
            <PromoBanner />

            {/* 7. New Arrivals Grid */}
            <ProductGrid 
              title="New Arrivals" 
              viewAllLink="/catalogue" 
              limit={4} 
              sort="created_at" 
            />

            {/* 8. Best Sellers Grid (Reusing Component) */}
            <ProductGrid 
              title="Best Sellers" 
              viewAllLink="/catalogue?sort=bestsellers" 
              limit={4} 
              sort="price" 
            />

          </div>
        </div>
      </main>

      {/* 9. Blog / News Section (Full Width) */}
      <LatestNews />

      <AiAdvisor />
      
    </div>
  );
}