"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { Users, ShieldCheck, ShieldAlert, Search, Loader2, Trash2 } from 'lucide-react';

export default function AdminAccountsPage() {
  const { token, user } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/v1/auth/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  const deleteUser = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to PERMANENTLY delete ${name}? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:8080/api/v1/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      await fetchUsers();
    } catch (err) {
      alert("Failed to delete user.");
    } finally {
      setDeletingId(null);
    }
  };

  const toggleStatus = async (userId: string) => {
    setTogglingId(userId);
    try {
      await axios.post(`http://localhost:8080/api/v1/auth/users/${userId}/toggle-status`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      await fetchUsers(); // Refresh
    } catch (err) {
      console.error(err);
      alert("Failed to update user status.");
    } finally {
      setTogglingId(null);
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>;
  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-black text-gray-900">User Account Management</h2>
           <p className="text-gray-500 mt-1">Review, authorize, or suspend system users.</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search accounts..." 
            className="w-full bg-gray-50 border border-gray-100 py-3 pl-12 pr-4 rounded-xl outline-none" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {users.map((u) => (
          <div key={u.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center font-bold text-primary border border-gray-100 text-xl">
                {u.username[0].toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">{u.username}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-bold uppercase tracking-wider">{u.role}</span>
                  <p className="text-sm text-gray-500">{u.email}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="text-right mr-4">
                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Business Type</p>
                  <p className="text-sm font-bold text-gray-700">{u.businessType || 'N/A'}</p>
               </div>
                  <button 
                onClick={() => toggleStatus(u.id)}
                disabled={togglingId === u.id || u.email === 'norbertndikumana@gmail.com'}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                  u.enabled 
                  ? 'bg-green-50 text-green-600 hover:bg-red-50 hover:text-red-600 group/btn' 
                  : 'bg-red-50 text-red-600 hover:bg-green-50 hover:text-green-600'
                }`}
               >
                 {togglingId === u.id ? <Loader2 className="animate-spin" size={18} /> : (
                   <>
                     {u.enabled ? (
                       <><ShieldCheck size={18} className="group-hover/btn:hidden" /><ShieldAlert size={18} className="hidden group-hover/btn:block" /> Active</>
                     ) : (
                       <><ShieldAlert size={18} /> Suspended</>
                     )}
                   </>
                 )}
               </button>

               <button 
                onClick={() => deleteUser(u.id, u.username)}
                disabled={deletingId === u.id || u.email === 'norbertndikumana@gmail.com'}
                className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all disabled:opacity-30"
               >
                 {deletingId === u.id ? <Loader2 className="animate-spin" size={20} /> : <Trash2 size={20} />}
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
