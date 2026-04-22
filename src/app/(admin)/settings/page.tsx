"use client";
import { useState } from 'react';
import { createClient } from '@/lib/supabase/browser';
import { CreditCard, Percent, Save } from 'lucide-react';

export default function AdminSettings() {
  const supabase = createClient();
  const [vat, setVat] = useState('15');
  const [loading, setLoading] = useState(false);

  const saveSettings = async () => {
    setLoading(true);
    // Saves to a simple key-value table we created earlier
    const { error } = await supabase.from('admin_settings').upsert({ key: 'vat_rate', value: vat });
    if (!error) alert("Global configuration updated!");
    setLoading(false);
  };

  return (
    <div className="max-w-4xl space-y-8">
      <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">Global Tuning</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-zinc-900 border border-white/5 p-8 rounded-2xl shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <Percent className="text-red-500" />
            <h3 className="font-bold uppercase italic text-sm">Tax Policy</h3>
          </div>
          <div>
            <label className="text-[10px] font-bold text-zinc-500 uppercase block mb-2">VAT Percentage (%)</label>
            <input 
              type="number" value={vat} onChange={e => setVat(e.target.value)}
              className="w-full bg-black border border-white/10 p-4 rounded text-white font-bold outline-none focus:border-red-600" 
            />
          </div>
        </section>

        <section className="bg-zinc-900 border border-white/5 p-8 rounded-2xl shadow-xl space-y-6 opacity-50 cursor-not-allowed">
          <div className="flex items-center gap-3">
            <CreditCard className="text-red-500" />
            <h3 className="font-bold uppercase italic text-sm">Merchant Gateway</h3>
          </div>
          <p className="text-[10px] text-zinc-500 italic">Integration with PayFast/Ozow pending ecommerce activation.</p>
        </section>
      </div>

      <button onClick={saveSettings} disabled={loading} className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded font-black uppercase italic tracking-widest transition-all flex items-center gap-3 shadow-lg shadow-red-600/10">
        {loading ? 'Updating...' : <><Save size={20}/> Push Updates</>}
      </button>
    </div>
  );
}