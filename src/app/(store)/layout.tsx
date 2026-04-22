import StoreHeader from "@/components/layout/navigation/StoreHeader";
import Footer from "@/components/store/Footer";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <StoreHeader />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}