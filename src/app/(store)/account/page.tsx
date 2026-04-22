"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";
import { 
  Package, 
  LogOut, 
  User as UserIcon, 
  MapPin, 
  CreditCard, 
  CheckCircle,
  Clock,
  Truck,
  ShieldCheck,
  Save
} from "lucide-react";
import Link from "next/link";

const statusColors: Record<string, string> = {
  'pending': 'text-yellow-600 bg-yellow-50 border-yellow-200',
  'processing': 'text-blue-600 bg-blue-50 border-blue-200',
  'shipped': 'text-purple-600 bg-purple-50 border-purple-200',
  'delivered': 'text-green-600 bg-green-50 border-green-200',
};

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("orders");
  
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function loadAccount() {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        router.replace('/auth');
        return;
      }
      setUser(session.user);

      // Fetch Profile Data
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
      
      if (profileData) setProfile(profileData);

      // Fetch Orders
      const { data: userOrders } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false });

      if (userOrders) setOrders(userOrders);
      setLoading(false);
    }
    loadAccount();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/');
    router.refresh();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profile.full_name,
          phone: profile.phone,
          address: profile.address
        })
        .eq('id', user.id);

      if (error) throw error;
      alert("Profile updated successfully!");
    } catch (err: any) {
      alert("Error saving profile: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center text-zinc-500 font-bold uppercase tracking-widest text-xs">Loading Garage...</div>;

  return (
    <div className="bg-[#F2F4F7] min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-zinc-900">
              My <span className="text-red-600">Garage</span>
            </h2>
            <p className="text-zinc-500 mt-1 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
              <ShieldCheck size={14} className="text-green-600" /> Verified Member
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white hover:bg-black transition-colors border border-zinc-300 px-6 py-3 rounded-sm bg-white"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="md:col-span-1 space-y-2">
            <TabButton icon={<Package />} label="Order History" isActive={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
            <TabButton icon={<UserIcon />} label="Profile Settings" isActive={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
            <TabButton icon={<MapPin />} label="Saved Addresses" isActive={activeTab === 'addresses'} onClick={() => setActiveTab('addresses')} />
            <TabButton icon={<CreditCard />} label="Payment Methods" isActive={activeTab === 'payment'} onClick={() => setActiveTab('payment')} />
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-3 bg-white border border-zinc-200 rounded-sm shadow-sm min-h-[500px]">
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="p-8">
                <h3 className="font-black uppercase italic text-xl tracking-tighter mb-6">Order History</h3>
                {orders.length === 0 ? (
                  <div className="text-center py-16 bg-zinc-50 border border-dashed border-zinc-200 rounded-sm">
                    <Package size={40} className="mx-auto text-zinc-300 mb-4" />
                    <p className="text-sm font-bold text-zinc-500 mb-4 uppercase tracking-widest">No orders found</p>
                    <Link href="/catalogue" className="text-xs font-black uppercase tracking-widest text-white bg-red-600 px-6 py-3 rounded-sm hover:bg-black transition-colors inline-block">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order.id} className="border border-zinc-100 p-6 rounded-sm flex flex-col md:flex-row justify-between md:items-center gap-6 hover:border-zinc-300 transition-colors bg-zinc-50/50">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <p className="font-mono text-sm font-bold text-zinc-900">#{order.id.split('-')[0].toUpperCase()}</p>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-sm border ${statusColors[order.status] || 'bg-zinc-100 text-zinc-600 border-zinc-200'}`}>
                              {order.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-bold">
                            {new Date(order.created_at).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </p>
                        </div>
                        <div className="text-left md:text-right flex flex-col md:items-end justify-between">
                          <p className="font-black italic text-xl text-zinc-900 mb-2">
                            R{Number(order.total_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}
                          </p>
                          <Link href={`/account/orders/${order.id}`} className="text-[10px] uppercase font-black text-red-600 hover:text-black transition-colors tracking-widest">
                            View Details →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="p-8">
                <h3 className="font-black uppercase italic text-xl tracking-tighter mb-6">Profile Settings</h3>
                <form onSubmit={handleSaveProfile} className="space-y-6 max-w-lg">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email Address (Read Only)</label>
                    <input type="text" disabled value={user?.email || ''} className="w-full bg-zinc-100 border border-zinc-200 p-3 text-sm rounded-sm text-zinc-500 cursor-not-allowed" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
                    <input 
                      type="text" 
                      value={profile?.full_name || ''} 
                      onChange={e => setProfile({...profile, full_name: e.target.value})}
                      className="w-full bg-white border border-zinc-300 p-3 text-sm rounded-sm outline-none focus:border-red-600 transition-colors" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Phone Number</label>
                    <input 
                      type="text" 
                      value={profile?.phone || ''} 
                      onChange={e => setProfile({...profile, phone: e.target.value})}
                      placeholder="+27..."
                      className="w-full bg-white border border-zinc-300 p-3 text-sm rounded-sm outline-none focus:border-red-600 transition-colors" 
                    />
                  </div>
                  <button disabled={saving} type="submit" className="bg-red-600 text-white px-8 py-3 text-[11px] font-black uppercase italic tracking-widest rounded-sm hover:bg-black transition-colors flex items-center gap-2 disabled:opacity-50">
                    <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </form>
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-black uppercase italic text-xl tracking-tighter">Saved Addresses</h3>
                </div>
                
                <div className="bg-zinc-50 border border-zinc-200 p-6 rounded-sm relative max-w-lg mb-8">
                  <span className="absolute top-4 right-4 bg-black text-white text-[9px] font-black uppercase px-2 py-1 tracking-widest rounded-sm">Default</span>
                  <MapPin className="text-zinc-400 mb-4" size={24} />
                  <textarea 
                    rows={4}
                    placeholder="Enter your full shipping address here..."
                    value={profile?.address || ''}
                    onChange={e => setProfile({...profile, address: e.target.value})}
                    className="w-full bg-white border border-zinc-300 p-3 text-sm rounded-sm outline-none focus:border-red-600 transition-colors resize-none mb-4"
                  />
                  <button onClick={handleSaveProfile} disabled={saving} className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:text-black transition-colors">
                    {saving ? 'Saving...' : 'Update Default Address'}
                  </button>
                </div>
              </div>
            )}

            {/* PAYMENT METHODS TAB */}
            {activeTab === 'payment' && (
              <div className="p-8">
                <h3 className="font-black uppercase italic text-xl tracking-tighter mb-6">Payment Methods</h3>
                <div className="bg-zinc-50 border border-zinc-200 p-8 rounded-sm text-center max-w-lg">
                  <CreditCard size={48} className="mx-auto text-zinc-300 mb-4" />
                  <p className="text-sm font-bold text-zinc-700 mb-2">No Saved Cards</p>
                  <p className="text-xs text-zinc-500 mb-6 leading-relaxed">
                    For your security, we currently process all payments through a secure external gateway (PayFast/Yoco) and do not store credit card details directly on our servers.
                  </p>
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase font-black tracking-widest text-green-600 bg-green-50 px-4 py-2 border border-green-200 rounded-sm">
                    <ShieldCheck size={14} /> 256-bit Encryption Active
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Component for the Sidebar Tabs
function TabButton({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all rounded-sm text-left ${
        isActive 
          ? 'bg-white text-red-600 shadow-sm border-l-4 border-red-600' 
          : 'text-zinc-500 hover:bg-white hover:text-zinc-900 border-l-4 border-transparent'
      }`}
    >
      <div className={`${isActive ? 'text-red-600' : 'text-zinc-400'}`}>
        {icon}
      </div>
      {label}
    </button>
  );
}