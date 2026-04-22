"use client";
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function VehicleSearch() {
  const [vehicleData, setVehicleData] = useState({ make: '', model: '', year: '', engine: '' });

  return (
    <div className="bg-zinc-900/80 border border-white/10 backdrop-blur-xl p-8 rounded-xl max-w-md w-full shadow-2xl">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2 uppercase tracking-tight">
        <span className="w-1.5 h-6 bg-red-600 rounded-full"></span>
        Search by Vehicle
      </h3>

      <div className="space-y-4">
        {['VEHICLE', 'YEAR', 'MAKE', 'MODEL', 'ENGINE'].map((label) => (
          <div key={label}>
            <label className="text-[10px] font-bold text-zinc-500 ml-1 mb-1 block tracking-widest">
              {label}
            </label>
            <select className="w-full bg-black border border-zinc-800 text-zinc-300 rounded-md p-3 text-sm focus:border-red-600 focus:outline-none transition-all appearance-none cursor-pointer">
              <option>Select {label.toLowerCase()}</option>
            </select>
          </div>
        ))}

        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-md mt-4 transition-all flex items-center justify-center gap-2 group uppercase italic tracking-tighter">
          Search Products
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}