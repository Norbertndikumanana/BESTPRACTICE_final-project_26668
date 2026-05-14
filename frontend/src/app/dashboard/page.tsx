"use client";

import { useAuth } from "@/context/AuthContext";
import { 
  Package, 
  ShoppingCart, 
  Bell, 
  TrendingUp, 
  Users, 
  AlertCircle 
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/api";

import { useRouter } from "next/navigation";

export default function DashboardOverview() {
  const { user } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    notifications: 0,
    users: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes, notificationsRes] = await Promise.all([
          api.get("/products").catch(() => ({ data: [] })),
          api.get("/orders").catch(() => ({ data: [] })),
          api.get("/notifications").catch(() => ({ data: [] }))
        ]);

        setStats({
          products: productsRes.data.length || 0,
          orders: ordersRes.data.length || 0,
          notifications: notificationsRes.data.length || 0,
          users: 0 
        });
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (!user) return null;

  const isAdmin = user.role === "ADMIN";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Package className="text-blue-600" size={24} />}
          label="Total Products"
          value={stats.products}
          trend="+12% from last month"
          color="bg-blue-50"
        />
        <StatCard 
          icon={<ShoppingCart className="text-green-600" size={24} />}
          label="Active Orders"
          value={stats.orders}
          trend="+5 new today"
          color="bg-green-50"
        />
        <StatCard 
          icon={<Bell className="text-purple-600" size={24} />}
          label="Notifications"
          value={stats.notifications}
          trend={`${stats.notifications} unread`}
          color="bg-purple-50"
        />
        <StatCard 
          icon={<TrendingUp className="text-orange-600" size={24} />}
          label="Total Revenue"
          value="$12,450"
          trend="+8% growth"
          color="bg-orange-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-6">
            <ActivityItem 
              icon={<Package size={18} />}
              title="New product added"
              desc="Industrial Mixer has been added to inventory"
              time="2 hours ago"
              color="bg-blue-100 text-blue-600"
            />
            <ActivityItem 
              icon={<ShoppingCart size={18} />}
              title="Order #1234 received"
              desc="New order from Global Supplies Ltd"
              time="5 hours ago"
              color="bg-green-100 text-green-600"
            />
            <ActivityItem 
              icon={<AlertCircle size={18} />}
              title="Low stock alert"
              desc="Steel Sheets are running low (5 units left)"
              time="Yesterday"
              color="bg-red-100 text-red-600"
            />
          </div>
        </div>

        {/* Quick Actions or System Status */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {user.role === 'BUYER' && (
              <QuickActionBtn 
                label="Create Order" 
                color="bg-primary" 
                onClick={() => router.push('/dashboard/market')}
              />
            )}
            {user.role === 'INDUSTRY' && (
              <QuickActionBtn 
                label="Add Product" 
                color="bg-secondary" 
                onClick={() => router.push('/dashboard/create-product')}
              />
            )}
            <QuickActionBtn 
              label="Generate Report" 
              color="bg-gray-800" 
              onClick={() => router.push('/dashboard/reports')}
            />
            <QuickActionBtn 
              label="System Settings" 
              color="bg-gray-400" 
              onClick={() => router.push('/dashboard/profile')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, color }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className={`${color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <p className="text-gray-500 text-sm font-medium">{label}</p>
      <h4 className="text-2xl font-black text-gray-900 mt-1">{value}</h4>
      <p className="text-xs text-gray-400 mt-2 font-medium">{trend}</p>
    </div>
  );
}

function ActivityItem({ icon, title, desc, time, color }: any) {
  return (
    <div className="flex gap-4">
      <div className={`${color} w-10 h-10 rounded-xl flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div>
        <h5 className="font-bold text-gray-900 text-sm">{title}</h5>
        <p className="text-gray-500 text-xs mt-0.5">{desc}</p>
        <p className="text-gray-400 text-[10px] mt-1 uppercase font-bold tracking-wider">{time}</p>
      </div>
    </div>
  );
}

function QuickActionBtn({ label, color, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`${color} text-white p-4 rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity`}
    >
      {label}
    </button>
  );
}
