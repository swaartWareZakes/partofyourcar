"use client";
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/browser';
import { Clock } from 'lucide-react';

export default function UserManagement() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchUsers() {
      // Use the secure RPC function
      const { data, error } = await supabase.rpc('get_admin_users');
      
      if (error) {
        console.error("Profiles Error:", error.message);
      } else if (data) {
        setUsers(data);
      }
      setLoading(false);
    }
    fetchUsers();
  }, [supabase]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">Garage Registry</h2>
        <span className="bg-zinc-800 text-zinc-400 px-4 py-2 rounded text-xs font-bold uppercase tracking-widest">
          Total Users: {users.length}
        </span>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-zinc-500 border-b border-white/5">
            <tr>
              <th className="p-6">Full Name</th>
              <th className="p-6">Email Address</th>
              <th className="p-6">Account Role</th>
              <th className="p-6">Registered</th>
              <th className="p-6 text-right">Last Active</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-zinc-500 text-center italic">Loading registry...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={5} className="p-6 text-zinc-500 text-center italic">No profiles found or access denied.</td></tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-all last:border-0">
                  <td className="p-6 font-bold text-white">{user.full_name || 'No Name Provided'}</td>
                  <td className="p-6 text-zinc-400 italic">{user.email}</td>
                  <td className="p-6">
                     <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-zinc-800 text-zinc-400'}`}>
                       {user.role}
                     </span>
                  </td>
                  <td className="p-6 text-zinc-500 text-xs">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="p-6 text-right">
                    {user.last_sign_in_at ? (
                      <div className="flex flex-col items-end">
                        <span className="text-white font-bold text-xs">
                          {new Date(user.last_sign_in_at).toLocaleDateString()}
                        </span>
                        <span className="text-[10px] text-zinc-500 flex items-center gap-1 mt-1">
                          <Clock size={10} />
                          {new Date(user.last_sign_in_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ) : (
                      <span className="text-zinc-600 text-xs italic">Never</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}