"use client";
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/browser';
import { DollarSign, Package, ShoppingCart, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, lowStock: 0, customers: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchDashboardData() {
      const [ordersRes, productsRes, profilesRes, recentOrdersRes] = await Promise.all([
        supabase.from('orders').select('total_amount'),
        supabase.from('products').select('stock_quantity'),
        supabase.from('profiles').select('id', { count: 'exact' }),
        supabase.from('orders').select('id, total_amount, status, created_at').order('created_at', { ascending: false }).limit(5)
      ]);

      const totalRevenue = ordersRes.data?.reduce((acc, curr) => acc + Number(curr.total_amount), 0) || 0;
      const lowStockCount = productsRes.data?.filter(p => p.stock_quantity < 5).length || 0;

      setStats({
        revenue: totalRevenue,
        orders: ordersRes.data?.length || 0,
        lowStock: lowStockCount,
        customers: profilesRes.count || 0
      });

      if (recentOrdersRes.data) setRecentOrders(recentOrdersRes.data);
    }
    fetchDashboardData();
  }, [supabase]);

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<DollarSign className="text-green-500" />} label="Revenue" value={`R${stats.revenue.toLocaleString()}`} trend="Live" />
        <StatCard icon={<ShoppingCart className="text-blue-500" />} label="Orders" value={stats.orders} trend="Total" />
        <StatCard icon={<Package className="text-red-500" />} label="Low Stock" value={stats.lowStock} trend="Action Required" />
        <StatCard icon={<Users className="text-purple-500" />} label="Customers" value={stats.customers} trend="Registered" />
      </div>

      {/* Recent Orders Feed */}
      <div className="bg-zinc-900 border border-white/5 rounded-2xl shadow-xl p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black uppercase italic tracking-tighter text-xl">Recent Incoming Orders</h3>
          <Link href="/orders" className="text-[10px] font-bold uppercase tracking-widest text-red-500 hover:text-white transition-colors flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        
        {recentOrders.length > 0 ? (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex justify-between items-center bg-black/50 p-4 rounded-xl border border-white/5">
                <div>
                  <p className="font-mono text-xs text-zinc-400 mb-1">#{order.id.split('-')[0]}</p>
                  <p className="text-sm font-bold">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-black italic text-red-500">R{Number(order.total_amount).toLocaleString()}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mt-1">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm italic">No recent orders found.</p>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl shadow-xl">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-black rounded-xl">{icon}</div>
        <span className="text-[10px] font-black uppercase text-zinc-500">{trend}</span>
      </div>
      <h3 className="text-zinc-500 text-xs font-bold uppercase mb-1">{label}</h3>
      <p className="text-2xl font-black italic text-white">{value}</p>
    </div>
  );
}