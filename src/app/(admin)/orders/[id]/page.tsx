"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/browser';
import { ArrowLeft, Printer, Save, Truck } from 'lucide-react';
import Link from 'next/link';

export default function OrderDetailPage() {
  const { id } = useParams();
  const supabase = createClient();
  
  const [order, setOrder] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [status, setStatus] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');

  useEffect(() => {
    async function fetchOrderDetails() {
      // 1. Fetch Order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .single();
      
      if (orderError) console.error("Order Error:", orderError);

      if (orderData) {
        setOrder(orderData);
        setStatus(orderData.status || 'pending');
        setTrackingNumber(orderData.tracking_number || '');
      }

      // 2. Fetch Items bought
      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select(`*, products(name, sku, image_urls)`)
        .eq('order_id', id);
        
      if (itemsError) console.error("Items Error:", itemsError);
      if (itemsData) setItems(itemsData);
      
      setLoading(false);
    }

    if (id) fetchOrderDetails();
  }, [id, supabase]);

  const handleUpdateOrder = async () => {
    setUpdating(true);
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status, tracking_number: trackingNumber })
        .eq('id', id);

      if (error) throw error;
      alert('Order successfully updated!');
    } catch (err: any) {
      alert('Failed to update order: ' + err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-10 text-zinc-500">Loading Order Details...</div>;
  if (!order) return <div className="p-10 text-red-500">Order not found.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link href="/orders" className="flex items-center gap-2 text-zinc-500 hover:text-white text-xs font-bold uppercase transition-colors w-fit">
        <ArrowLeft size={14} /> Back to Orders
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 gap-4">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            Order #{order.id.split('-')[0].toUpperCase()}
          </h2>
          <p className="text-zinc-500 text-sm mt-1">Placed on {new Date(order.created_at).toLocaleString()}</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="p-3 bg-zinc-900 border border-white/5 rounded hover:bg-zinc-800 text-zinc-400 transition-colors">
            <Printer size={18} />
          </button>
          <button 
            onClick={handleUpdateOrder}
            disabled={updating}
            className="flex-1 md:flex-none bg-red-600 text-white px-8 py-3 text-xs font-black uppercase flex items-center justify-center gap-2 hover:bg-red-700 transition-all rounded disabled:opacity-50"
          >
            {updating ? "Saving..." : <><Save size={16} /> Save Updates</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-red-600/20 rounded-xl p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-600"></div>
            <h3 className="text-sm font-black uppercase italic mb-6 flex items-center gap-2 text-white">
              <Truck className="text-red-500" size={18} /> Dispatch Controls
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Order Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-black border border-white/10 text-white text-sm p-3 rounded outline-none focus:border-red-600">
                  <option value="pending">Pending (Awaiting fulfillment)</option>
                  <option value="processing">Processing (In warehouse)</option>
                  <option value="shipped">Shipped (With courier)</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 block">Tracking Number</label>
                <input type="text" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} placeholder="e.g. TCG-991204" className="w-full bg-black border border-white/10 text-white text-sm p-3 rounded outline-none focus:border-red-600 font-mono" />
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 md:p-8">
            <h3 className="text-sm font-black uppercase italic mb-6 text-white">Items Ordered ({items.length})</h3>
            <div className="space-y-4">
              {items.length === 0 && <p className="text-zinc-500 italic text-sm">No items linked to this order.</p>}
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0 gap-4">
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-white/5 rounded border border-white/10 flex-shrink-0 overflow-hidden">
                       <img src={item.products?.image_urls?.[0]} alt={item.products?.name} className="w-full h-full object-contain p-1" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{item.products?.name || "Unknown Part"}</p>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">SKU: {item.products?.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-zinc-500 uppercase mb-1">Qty: {item.quantity}</p>
                    <p className="text-sm font-black italic text-red-500">R{Number(item.price_at_time).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 md:p-8 space-y-4">
            <h3 className="text-sm font-black uppercase italic mb-2 text-white">Customer Info</h3>
            <div>
              <p className="text-sm font-bold text-white">{order.customer_name || 'Guest Checkout'}</p>
              <p className="text-xs text-zinc-400 mt-1">{order.customer_email || 'No email provided'}</p>
              {order.customer_phone && <p className="text-xs text-zinc-400 mt-1">{order.customer_phone}</p>}
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Shipping Address</p>
              <p className="text-xs text-zinc-300 leading-relaxed bg-black/50 p-3 rounded border border-white/5">
                {order.shipping_address || 'No address provided'}
              </p>
            </div>
          </div>

          <div className="bg-black border border-white/10 rounded-xl p-6 md:p-8 space-y-4">
             <div className="flex justify-between text-xs text-zinc-400">
                <span>Subtotal</span>
                <span>R{(Number(order.total_amount) - Number(order.vat_amount) - Number(order.shipping_cost)).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
             </div>
             <div className="flex justify-between text-xs text-zinc-400">
                <span>VAT</span>
                <span>R{Number(order.vat_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
             </div>
             <div className="flex justify-between text-xs text-zinc-400">
                <span>Shipping</span>
                <span>{Number(order.shipping_cost) === 0 ? 'Free' : `R${Number(order.shipping_cost).toLocaleString(undefined, {minimumFractionDigits: 2})}`}</span>
             </div>
             <div className="flex justify-between pt-4 border-t border-white/10 mt-2">
                <span className="font-bold text-sm uppercase italic text-white">Total Paid</span>
                <span className="font-black text-2xl italic text-red-500">R{Number(order.total_amount).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}