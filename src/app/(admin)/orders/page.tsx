"use client";

import React, { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/browser';
import { Eye, Truck, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

const statusConfig: Record<string, { label: string, color: string, icon: React.ReactNode }> = {
  'pending': { label: 'Pending', color: 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20', icon: <Clock size={12}/> },
  'processing': { label: 'Processing', color: 'bg-blue-500/10 text-blue-500 border border-blue-500/20', icon: <Truck size={12}/> },
  'shipped': { label: 'Shipped', color: 'bg-purple-500/10 text-purple-500 border border-purple-500/20', icon: <Truck size={12}/> },
  'delivered': { label: 'Delivered', color: 'bg-green-500/10 text-green-500 border border-green-500/20', icon: <CheckCircle size={12}/> },
};

export default function OrderManagement() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchOrders() {
      // Removed the broken profiles join. Fetching raw orders directly.
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Failed to fetch orders:", error);
      } else if (data) {
        setOrders(data);
      }
      setLoading(false);
    }
    fetchOrders();
  }, [supabase]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white">Order Fulfillment</h2>
        <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase border border-white/5 transition-colors rounded">
          Export CSV
        </button>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-zinc-500 border-b border-white/5">
            <tr>
              <th className="p-5 font-bold">Order ID</th>
              <th className="p-5 font-bold">Customer</th>
              <th className="p-5 font-bold">Date</th>
              <th className="p-5 font-bold">Total (ZAR)</th>
              <th className="p-5 font-bold">Status</th>
              <th className="p-5 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr><td colSpan={6} className="p-8 text-center text-zinc-500 italic">Loading orders...</td></tr>
            ) : orders.length === 0 ? (
              <tr><td colSpan={6} className="p-8 text-center text-zinc-500 italic">No orders found.</td></tr>
            ) : (
              orders.map((order) => {
                const config = statusConfig[order.status] || statusConfig['pending'];
                
                return (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-all last:border-0">
                    <td className="p-5 font-mono text-xs text-zinc-300">
                      {order.id.split('-')[0].toUpperCase()}
                    </td>
                    <td className="p-5">
                       {/* Pulling direct customer info or fallback */}
                       <p className="font-bold text-white">{order.customer_name || 'Guest User'}</p>
                       <p className="text-[10px] text-zinc-500">{order.customer_email || 'No email provided'}</p>
                    </td>
                    <td className="p-5 text-zinc-400 text-xs">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-5 font-black italic text-white">
                      R{Number(order.total_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}
                    </td>
                    <td className="p-5">
                       <span className={`${config.color} px-3 py-1.5 rounded-full text-[9px] font-black uppercase flex items-center gap-1.5 w-fit`}>
                         {config.icon} {config.label}
                       </span>
                    </td>
                    <td className="p-5 text-right">
                      {/* FIX: Changed href from /admin/orders/... to just /orders/... */}
                      <Link href={`/orders/${order.id}`} className="inline-block p-2 bg-black border border-white/10 rounded text-zinc-400 hover:text-red-500 hover:border-red-500/50 transition-all">
                        <Eye size={16} />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}