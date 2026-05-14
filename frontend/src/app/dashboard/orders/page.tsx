"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { 
  Clock, CheckCircle, Truck, Package, 
  ArrowRight, User, Factory, ShoppingBag,
  CheckCircle2, AlertCircle, Loader2
} from 'lucide-react';

export default function OrdersPage() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, usersRes] = await Promise.all([
          axios.get('http://localhost:8080/api/v1/orders', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          user?.role === 'INDUSTRY' ? axios.get('http://localhost:8080/api/v1/auth/users', {
            headers: { Authorization: `Bearer ${token}` }
          }) : Promise.resolve({ data: [] })
        ]);
        setOrders(ordersRes.data);
        if (user?.role === 'INDUSTRY') {
          setSuppliers(usersRes.data.filter((u: any) => u.role === 'SUPPLIER'));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchData();
  }, [token, user]);

  const handleStatusUpdate = async (orderId: string, endpoint: string, data = {}) => {
    setProcessingId(orderId);
    try {
      const res = await axios.put(`http://localhost:8080/api/v1/orders/${orderId}/${endpoint}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(orders.map(o => o.id === orderId ? res.data : o));
    } catch (err) {
      console.error(err);
      alert("Transition failed.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReport = async (order: any) => {
    const reason = prompt("Enter the reason for reporting this order:");
    if (!reason) return;
    try {
      await axios.post('http://localhost:8080/api/v1/reports', {
        reportedOrderId: order.id,
        reportedUserId: order.industry?.id, // Default to reporting the industry for now
        reason: reason
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Report submitted successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to submit report.");
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>;
  if (!user) return null;

  const isBuyer = user?.role === 'BUYER';
  const accentColor = isBuyer ? '#2F80ED' : '#1e4d5c';

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Order Management</h2>
        <p className="text-gray-500 mt-2 font-medium">Track and manage multi-step fulfillment workflows.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {orders.length > 0 ? orders.map((order) => (
          <div key={order.id} className="bg-white rounded-[2rem] border border-gray-50 shadow-xl shadow-gray-500/5 p-10 hover:shadow-gray-500/10 transition-all group relative">
            <button 
              onClick={() => handleReport(order)}
              className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors tooltip"
              title="Report this order"
            >
              <AlertCircle size={20} />
            </button>
            <div className="flex flex-col lg:flex-row gap-10 items-start lg:items-center">
              {/* Product Info */}
              <div className="flex items-center gap-6 min-w-[320px]">
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden border border-gray-100">
                  {order.product.imageUrl ? (
                    <img src={order.product.imageUrl} alt={order.product.name} className="w-full h-full object-cover" />
                  ) : <Package className="text-gray-300" size={32} />}
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-xl group-hover:text-[#2F80ED] transition-colors">{order.product.name}</h4>
                  <p className="text-gray-500 font-bold mt-1">Qty: {order.quantity} • <span className="text-gray-900">${order.totalPrice.toLocaleString()}</span></p>
                </div>
              </div>

              {/* Status Stepper */}
              <div className="flex-1 flex flex-col gap-2">
                 <div className="flex items-center gap-4">
                    <StatusBadge status={order.status} />
                    <ArrowRight className="text-gray-200" size={16} />
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">
                       Current Phase
                    </div>
                 </div>
                 <p className="text-gray-500 text-sm font-medium">
                    {order.status === 'PENDING_INDUSTRY' && "Awaiting industry verification of stock and price."}
                    {order.status === 'CONFIRMED_INDUSTRY' && "Confirmed. Looking for the best logistics provider."}
                    {order.status === 'ASSIGNED_SUPPLIER' && "Logistics assigned. Preparing for dispatch."}
                    {order.status === 'ON_THE_WAY' && "Your items are currently in transit."}
                    {order.status === 'DELIVERED' && "Delivery confirmed. Please verify receipt."}
                    {order.status === 'COMPLETED' && "Transaction finalized."}
                 </p>
              </div>

              {/* Role Actions */}
              <div className="flex items-center gap-4">
                {user?.role === 'INDUSTRY' && order.status === 'PENDING_INDUSTRY' && (
                  <button 
                    onClick={() => handleStatusUpdate(order.id, 'confirm')}
                    className="bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all active:scale-95"
                  >
                    Confirm Order
                  </button>
                )}

                {user?.role === 'INDUSTRY' && order.status === 'CONFIRMED_INDUSTRY' && (
                  <div className="flex gap-2">
                    <select 
                      className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-primary font-bold text-gray-600 appearance-none cursor-pointer"
                      onChange={(e) => {
                        if (e.target.value) handleStatusUpdate(order.id, 'assign', { supplierId: e.target.value });
                      }}
                    >
                      <option value="">Assign Supplier</option>
                      {suppliers.map(s => <option key={s.id} value={s.id}>{s.fullName || s.username}</option>)}
                    </select>
                  </div>
                )}

                {user?.role === 'SUPPLIER' && order.status === 'ASSIGNED_SUPPLIER' && (
                  <button 
                    onClick={() => handleStatusUpdate(order.id, 'ship')}
                    className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
                  >
                    <Truck size={18} /> Mark as Shipped
                  </button>
                )}

                {user?.role === 'BUYER' && order.status === 'ON_THE_WAY' && (
                  <button 
                    onClick={() => handleStatusUpdate(order.id, 'complete')}
                    className="bg-[#2F80ED] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all flex items-center gap-2 active:scale-95"
                  >
                    <CheckCircle2 size={18} /> Confirm Receipt
                  </button>
                )}

                {processingId === order.id && <Loader2 className="animate-spin text-[#2F80ED]" />}
              </div>
            </div>
          </div>
        )) : (
          <div className="bg-white rounded-[3rem] p-24 text-center border-2 border-dashed border-gray-100 shadow-inner">
            <ShoppingBag size={80} className="mx-auto text-gray-100 mb-8" />
            <h3 className="text-2xl font-black text-gray-300 tracking-tight">System holds no active orders</h3>
            <p className="text-gray-400 mt-3 font-medium">All relevant procurement activities will be logged here.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: any = {
    'PENDING_INDUSTRY': 'bg-amber-50 text-amber-600 border-amber-100',
    'CONFIRMED_INDUSTRY': 'bg-blue-50 text-blue-600 border-blue-100',
    'ASSIGNED_SUPPLIER': 'bg-purple-50 text-purple-600 border-purple-100',
    'ON_THE_WAY': 'bg-orange-50 text-orange-600 border-orange-100',
    'COMPLETED': 'bg-green-50 text-green-600 border-green-100',
  };

  return (
    <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm ${colors[status] || 'bg-gray-50 text-gray-500'}`}>
      {status ? status.replace('_', ' ') : 'UNKNOWN'}
    </span>
  );
}
