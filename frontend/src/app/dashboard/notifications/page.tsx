"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { Bell, Info, AlertTriangle, CheckCircle2, Inbox, ShoppingBag } from 'lucide-react';

export default function NotificationsPage() {
  const { token, user } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/v1/notifications', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setNotifications(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchNotifications();
  }, [token]);

  const markRead = async (id: number) => {
    try {
      await axios.post(`http://localhost:8080/api/v1/notifications/${id}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Notifications Center</h2>
          <p className="text-gray-500 mt-1">Stay updated with stock alerts and transfer status.</p>
        </div>
        <button className="text-primary font-bold hover:underline">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {Array.isArray(notifications) && notifications.length > 0 ? (
          notifications.map((n) => (
            <div 
              key={n.id} 
              className={`p-6 rounded-3xl border transition-all flex items-start gap-4 ${
                n.read 
                ? 'bg-white border-gray-100 opacity-60' 
                : 'bg-white border-primary shadow-sm ring-1 ring-primary/5'
              }`}
            >
              <div className={`p-3 rounded-2xl ${
                n.type === 'LOW_STOCK' ? 'bg-amber-100 text-amber-600' :
                n.type === 'EXPIRY_WARNING' ? 'bg-red-100 text-red-600' : 
                n.type === 'PURCHASE_ALERT' ? 'bg-green-100 text-green-600' :
                'bg-blue-100 text-blue-600'
              }`}>
                {n.type === 'LOW_STOCK' ? <AlertTriangle size={24} /> :
                 n.type === 'EXPIRY_WARNING' ? <Clock size={24} /> : 
                 n.type === 'PURCHASE_ALERT' ? <ShoppingBag size={24} /> :
                 <Info size={24} />}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                   <h4 className="font-bold text-gray-900">{n.type ? n.type.replace('_', ' ') : 'System Alert'}</h4>
                   <span className="text-xs text-gray-400 font-medium">{n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ''}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{n.message}</p>
                {!n.read && (
                  <button 
                    onClick={() => markRead(n.id)}
                    className="mt-4 text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Mark as read <CheckCircle2 size={12} />
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
            <Inbox size={64} className="mx-auto text-gray-200 mb-6" />
            <h3 className="text-xl font-bold text-gray-400">All caught up!</h3>
            <p className="text-gray-400 mt-2">You don't have any notifications at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Clock({ size, className }: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}
