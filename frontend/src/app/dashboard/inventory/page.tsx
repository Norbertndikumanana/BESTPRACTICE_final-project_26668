"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Package, Plus, Search, Calendar, ShieldCheck, Trash2 } from 'lucide-react';

export default function InventoryPage() {
  const { token, user } = useAuth();
  const [stock, setStock] = useState<any[]>([]);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/v1/stock', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStock(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchStock();
  }, [token]);

  const handleDelete = async (productId: number) => {
    try {
      await axios.delete(`http://localhost:8080/api/v1/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStock(stock.filter(item => item.product?.id !== productId));
    } catch (err) {
      console.error(err);
      alert("Failed to delete product. It might be in use.");
    }
  };

  if (!user) return null;
  const isBuyer = user.role === 'BUYER';
  const primaryColor = isBuyer ? '#2F80ED' : '#1e4d5c';

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50">
        <div className="relative w-96">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search inventory..." 
            className="w-full bg-gray-50 border-none py-4 pl-14 pr-6 rounded-2xl outline-none focus:ring-2 focus:ring-[#2F80ED]/20 text-gray-900 font-medium transition-all" 
          />
        </div>
        {user?.role === 'INDUSTRY' && (
          <Link href="/dashboard/create-product" className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg transition-all active:scale-95">
            <Plus size={20} /> Add New Product
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {Array.isArray(stock) && stock.length > 0 ? (
          stock.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-gray-500/5 border border-gray-50 group hover:shadow-gray-500/10 transition-all flex flex-col">
              <div className="flex items-start justify-between mb-8">
                <div className="w-20 h-20 bg-gray-50 rounded-[1.5rem] flex items-center justify-center overflow-hidden border border-gray-100 group-hover:scale-105 transition-transform">
                  {item.product?.imageUrl ? (
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    <Package className="text-gray-300" size={32} />
                  )}
                </div>
                <span className="bg-green-50 text-green-600 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-green-100 shadow-sm">
                  Available
                </span>
              </div>
              
              <h4 className="text-2xl font-black text-gray-900 mb-2 truncate">{item.product?.name || 'Unknown Product'}</h4>
              <p className="text-gray-500 text-sm font-medium line-clamp-2 mb-6 flex-1">{item.product?.description || 'No description available'}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter mb-1 flex items-center gap-1">
                      <Calendar size={10} /> Expiry
                    </p>
                    <p className="text-xs font-bold text-gray-900">{item.product?.expiryDate || 'N/A'}</p>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter mb-1 flex items-center gap-1">
                      <ShieldCheck size={10} /> Certified
                    </p>
                    <p className="text-xs font-bold text-gray-900">{item.product?.manufacturingDate || 'N/A'}</p>
                 </div>
              </div>

              <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-[0.1em]">Unit Count</p>
                  <p className="text-3xl font-black" style={{ color: primaryColor }}>{item.quantity}</p>
                </div>
                {user?.role === 'INDUSTRY' && (
                  <button 
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this product? This will remove all associated stock.')) {
                        if (item.product?.id) handleDelete(item.product.id);
                      }
                    }}
                    className="text-red-500 font-black text-xs bg-red-50 px-6 py-3 rounded-xl hover:bg-red-100 transition-colors flex items-center gap-2"
                  >
                    <Trash2 size={16} /> Wipe Data
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100 shadow-inner">
            <Package size={80} className="mx-auto mb-6 text-gray-100" />
            <h3 className="text-2xl font-black text-gray-300">Inventory Exhausted</h3>
            <p className="text-gray-400 mt-2 font-medium">Your stock management system is currently empty.</p>
          </div>
        )}
      </div>
    </div>
  );
}
