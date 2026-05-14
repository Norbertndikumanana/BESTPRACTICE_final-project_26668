"use client";

import { useAuth } from '@/context/AuthContext';
import { useInactivity } from '@/context/useInactivity';
import { 
  LayoutDashboard, Package, ShoppingCart, 
  Bell, LogOut, Briefcase, ChevronRight,
  Plus, Clock, Users, ShieldAlert, X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, token, logout, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { showWarning, timeLeft } = useInactivity(1800, 1800);

  useEffect(() => {
    if (!isLoading && !token) router.push('/login');
  }, [token, router, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!user) return null;

  const isAdmin = user.role === 'ADMIN';
  const isBuyer = user.role === 'BUYER';
  const primaryColor = isAdmin ? '#E11D48' : (isBuyer ? '#2F80ED' : '#1e4d5c');
  const secondaryColor = isAdmin ? '#FB7185' : (isBuyer ? '#56CCF2' : '#f59e0b');
  const bgColor = isAdmin ? '#FFF1F2' : (isBuyer ? '#fbfbfc' : '#f8fafc');

  return (
    <div className={`min-h-screen flex transition-colors duration-500`} style={{ 
      backgroundColor: bgColor,
      ['--primary' as any]: primaryColor,
      ['--secondary' as any]: secondaryColor
    }}>
      {/* Session Inactivity Warning */}
      {showWarning && (
        <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-right-4">
           <div className="bg-white border-2 border-primary rounded-2xl p-6 shadow-2xl flex items-start gap-4 max-w-sm">
             <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <ShieldAlert size={24} />
             </div>
             <div>
               <h5 className="font-bold text-gray-900">Inactivity Timeout</h5>
               <p className="text-gray-500 text-sm mt-1">You've been inactive for a while. You'll be logged out in <span className="font-bold text-primary">{timeLeft} seconds</span> for security.</p>
               <button 
                  onClick={() => window.dispatchEvent(new Event('mousedown'))}
                  className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90"
               >
                 I'm still here
               </button>
             </div>
           </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-72 text-white flex flex-col p-6 fixed h-full shadow-2xl z-20" style={{ backgroundColor: primaryColor }}>
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Briefcase size={22} />
          </div>
          <span className="text-xl font-bold tracking-tight">Trade Bridge</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="Overview" href="/dashboard" />
          
          {isAdmin && (
            <>
              <SidebarLink icon={<Users size={20} />} label="Manage Accounts" href="/dashboard/accounts" />
              <SidebarLink icon={<ShieldAlert size={20} />} label="Complaints" href="/dashboard/reports" />
            </>
          )}

          {user.role !== 'SUPPLIER' && !isAdmin && (
            <SidebarLink icon={<Package size={20} />} label="Inventory" href="/dashboard/inventory" />
          )}
          
          {user.role === 'BUYER' && (
            <SidebarLink icon={<ShoppingCart size={20} />} label="View Products" href="/dashboard/market" />
          )}
          
          {user.role === 'INDUSTRY' && (
            <SidebarLink icon={<Plus size={20} />} label="Publish Goods" href="/dashboard/create-product" />
          )}
          
          {(user.role !== 'ADMIN') && (
            <SidebarLink icon={<Clock size={20} />} label="Orders" href="/dashboard/orders" />
          )}

          <SidebarLink icon={<Bell size={20} />} label="Notifications" href="/dashboard/notifications" />
        </nav>

        <button onClick={logout} className="flex items-center gap-3 p-4 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all mt-auto">
          <LogOut size={20} />
          <span className="font-semibold">Sign Out</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-10 min-h-screen">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight capitalize">
              {pathname.split('/').pop() === 'dashboard' ? 'Overview' : pathname.split('/').pop()?.replace('-', ' ')}
            </h1>
            <p className="text-gray-500 mt-1 font-medium italic">
              {isAdmin ? `Administrator Control Center | System Health: Optimal` : (isBuyer ? `Welcome to your Buyer Portal, ${user.username}` : `Hello, ${user.username} (Role: ${user.role})`)}
            </p>
          </div>
          <div className="flex items-center gap-4">
             <Link 
               href="/dashboard/profile"
               className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-lg overflow-hidden border-4 border-white hover:scale-110 transition-transform cursor-pointer" 
               style={{ backgroundColor: primaryColor }}
             >
               {user.username[0].toUpperCase()}
             </Link>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, href }: { icon: any, label: string, href: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link 
      href={href}
      className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all font-medium ${
        active 
        ? 'bg-white/20 text-white shadow-lg' 
        : 'text-gray-300 hover:text-white hover:bg-white/10'
      }`}
    >
      {icon}
      <span>{label}</span>
      {active && <ChevronRight className="ml-auto" size={16} />}
    </Link>
  );
}
