"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Layers, Mail, Lock, User, Briefcase, Loader2, ShieldCheck, Plus } from 'lucide-react';
import axios from 'axios';

export default function SignupPage() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    role: 'BUYER',
    businessType: '',
    otherBusinessType: ''
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/v1/auth/register', form);
      alert("Registration successful! You can now log in.");
      router.push('/login');
    } catch (err: any) {
      console.error("Signup Error:", err);
      const message = err.response?.data || "Registration failed. Make sure the backend is running.";
      alert(message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 text-gray-900">
      <div className="max-w-xl w-full glass p-10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-primary">Join Trade Bridge</h2>
          <p className="text-gray-600 mt-2">Scale your global trade operations</p>
        </div>

        <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile/Company Info */}
          <div className="relative md:col-span-2">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Full Name / Company Name" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
              value={form.fullName}
              onChange={(e) => setForm({...form, fullName: e.target.value})}
              required
            />
          </div>
          
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Username" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
              value={form.username}
              onChange={(e) => setForm({...form, username: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
              value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary appearance-none"
              value={form.role}
              onChange={(e) => setForm({...form, role: e.target.value})}
            >
              <option value="BUYER">Buyer / Customer</option>
              <option value="SUPPLIER">Supplier / Store</option>
              <option value="INDUSTRY">Industry Owner</option>
            </select>
          </div>

          {form.role === 'BUYER' && (
            <div className="relative md:col-span-2 space-y-4 animate-in fade-in slide-in-from-top-2">
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                <select 
                  className="w-full bg-white border-2 border-primary/20 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary appearance-none font-bold text-primary"
                  value={form.businessType}
                  onChange={(e) => setForm({...form, businessType: e.target.value})}
                  required
                >
                  <option value="">Select Business Type</option>
                  <option value="RETAIL">Retail Store</option>
                  <option value="WHOLESALE">Wholesale / Distribution</option>
                  <option value="MANUFACTURING">Manufacturing</option>
                  <option value="LOGISTICS">Logistics Provider</option>
                  <option value="CONSTRUCTION">Construction / Infrastructure</option>
                  <option value="OTHER">Other Business Type</option>
                </select>
              </div>
              
              {form.businessType === 'OTHER' && (
                <div className="relative animate-in slide-in-from-left-2">
                  <Plus className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input 
                    type="text" 
                    placeholder="Describe your business type..." 
                    className="w-full bg-primary/5 border border-primary/20 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary font-medium"
                    value={form.otherBusinessType}
                    onChange={(e) => setForm({...form, otherBusinessType: e.target.value})}
                    required
                  />
                </div>
              )}
            </div>
          )}
          
          <button 
            type="submit" 
            disabled={loading}
            className="md:col-span-2 w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-8 text-gray-600">
          Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
