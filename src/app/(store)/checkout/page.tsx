"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cartStore";
import { createClient } from "@/lib/supabase/browser";
import { ShieldCheck, Truck, Lock, UserCircle } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const supabase = createClient();
  const { items, getTotal, clearCart } = useCartStore();

  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
  });

  // Calculations
  const subtotal = getTotal();
  const vatRate = 0.15; 
  const vatAmount = subtotal * vatRate;
  const shippingCost = subtotal > 2500 ? 0 : 150; 
  const grandTotal = subtotal + vatAmount + shippingCost;

  useEffect(() => {
    setMounted(true);
    async function checkUser() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserId(session.user.id);
        setFormData(prev => ({ ...prev, email: session.user.email || "" }));
      }
      setAuthChecking(false);
    }
    checkUser();
  }, [supabase]);

  if (!mounted) return null;
  if (items.length === 0 && mounted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Your Cart is Empty</h2>
        <Link href="/catalogue" className="bg-red-600 text-white px-8 py-3 font-black uppercase italic tracking-widest hover:bg-black transition-colors rounded-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fullAddress = `${formData.address}, ${formData.city}, ${formData.province}, ${formData.postalCode}`;
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();

      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: userId, 
          total_amount: grandTotal,
          status: 'pending',
          shipping_address: fullAddress,
          vat_amount: vatAmount,
          shipping_cost: shippingCost,
          customer_name: fullName,
          customer_email: formData.email,
          customer_phone: formData.phone
        })
        .select('id')
        .single();

      if (orderError) throw orderError;

      const orderItems = items.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        quantity: item.quantity,
        price_at_time: item.price
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;

      clearCart();
      router.push(`/checkout/success?orderId=${orderData.id}`);
      
    } catch (error: any) {
      console.error(error);
      alert("Checkout failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F2F4F7] min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-zinc-900">
            Secure Checkout
          </h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-2 flex items-center gap-2">
            <Lock size={14} className="text-green-600" /> SSL Encrypted Connection
          </p>
        </div>

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Guest vs Login Prompt in src/app/(store)/checkout/page.tsx */}
            {!authChecking && !userId && (
              <div className="bg-zinc-900 text-white p-6 border border-zinc-800 rounded-sm shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <UserCircle size={32} className="text-zinc-400" />
                  <div>
                    <h3 className="font-black uppercase italic tracking-tighter text-lg">Have an account?</h3>
                    <p className="text-xs text-zinc-400">Sign in to track your order history and checkout faster.</p>
                  </div>
                </div>
                
                {/* UPDATED: Added ?next=/checkout so they return here after signing in */}
                <Link 
                  href="/auth?next=/checkout" 
                  className="bg-white text-black px-8 py-3 font-black uppercase italic text-[11px] tracking-widest hover:bg-red-600 hover:text-white transition-colors w-full md:w-auto text-center rounded-sm"
                >
                  Sign In
                </Link>
              </div>
            )}
            <div className="bg-white p-6 md:p-8 border border-zinc-200 rounded-sm shadow-sm">
              <h2 className="text-lg font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-100 pb-4">
                1. Contact & Shipping Info {userId ? "(Logged In)" : "(Guest Checkout)"}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">First Name *</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Last Name *</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email Address *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Phone Number *</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Street Address *</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} placeholder="House number and street name" className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">City / Town *</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Province *</label>
                  <select required name="province" value={formData.province} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm appearance-none cursor-pointer">
                    <option value="">Select Province...</option>
                    <option value="Gauteng">Gauteng</option>
                    <option value="Western Cape">Western Cape</option>
                    <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                    <option value="Eastern Cape">Eastern Cape</option>
                    <option value="Free State">Free State</option>
                    <option value="Mpumalanga">Mpumalanga</option>
                    <option value="Limpopo">Limpopo</option>
                    <option value="North West">North West</option>
                    <option value="Northern Cape">Northern Cape</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Postal Code *</label>
                  <input required name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm outline-none focus:border-red-600 rounded-sm" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 border border-zinc-200 rounded-sm shadow-sm opacity-50 relative">
              <div className="absolute inset-0 z-10"></div> 
              <h2 className="text-lg font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-100 pb-4 flex items-center gap-2">
                2. Payment Gateway <span className="text-[10px] bg-zinc-800 text-white px-2 py-1 rounded not-italic tracking-widest">Simulation Mode</span>
              </h2>
              <p className="text-sm text-zinc-600 mb-4">
                For this prototype, clicking "Place Order" will bypass the payment gateway (PayFast/Yoco) and create the order directly in the database.
              </p>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="bg-white p-6 md:p-8 border border-zinc-200 rounded-sm shadow-sm h-fit sticky top-24">
            <h2 className="text-lg font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-100 pb-4">
              Order Summary
            </h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-start">
                  <div className="w-16 h-16 bg-zinc-50 border border-zinc-100 rounded-sm overflow-hidden flex-shrink-0">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-1" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-tight line-clamp-2 leading-tight">{item.name}</p>
                    <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-widest">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-xs font-black italic text-zinc-900">
                    R{(item.price * item.quantity).toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-100 pt-4 space-y-3 text-sm mb-6">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span className="font-bold text-zinc-900">R{subtotal.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>VAT (15%)</span>
                <span className="font-bold text-zinc-900">R{vatAmount.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Shipping</span>
                {shippingCost === 0 ? (
                  <span className="font-bold text-green-600 uppercase text-[10px] tracking-widest">Free</span>
                ) : (
                  <span className="font-bold text-zinc-900">R{shippingCost.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}</span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-zinc-900 pt-4 mb-8">
              <span className="font-black uppercase tracking-tighter">Total</span>
              <span className="text-2xl font-black italic text-red-600">
                R{grandTotal.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}
              </span>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-red-600 text-white font-black uppercase italic tracking-widest py-4 rounded-sm hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : "Place Order Now"}
            </button>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                <Truck size={14} className="text-zinc-900" /> Fast Local Shipping
              </div>
              <div className="flex items-center gap-3 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                <ShieldCheck size={14} className="text-zinc-900" /> Buyer Protection Guaranteed
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}