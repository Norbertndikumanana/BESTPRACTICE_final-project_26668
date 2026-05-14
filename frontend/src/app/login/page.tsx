"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Layers, Mail, Lock, Loader2, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import api from '@/lib/api';

export default function LoginPage() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successInfo, setSuccessInfo] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessInfo("");
    try {
      const res = await api.post('/auth/login', form);
      login(res.data);
      router.push('/dashboard');
    } catch (err: any) {
      console.error("Login Error:", err);
      let errorMessage = "Connection failed. Please check your network.";
      
      if (err.response) {
        const data = err.response.data;
        const status = err.response.status;

        // If we get an Auth error, clear old data
        if (status === 403 || status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
        
        if (typeof data === 'string' && data.length > 0) {
          errorMessage = data;
        } else if (data && data.message) {
          errorMessage = data.message;
        } else {
          errorMessage = `Server returned error ${status}. Please check backend logs.`;
        }
      }
      
      alert("⚠️ LOGIN FAILED: " + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full glass p-10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 logo-animation">
            <Layers className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-primary">Welcome Back</h2>
          <p className="text-gray-600 mt-2">Sign in to your Trade Bridge account</p>
        </div>

        {successInfo && (
          <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-2 duration-300">
             <ShieldAlert size={20} />
             <p className="text-sm font-medium">{successInfo}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Username" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary transition-all text-gray-900"
              value={form.username}
              onChange={(e) => setForm({...form, username: e.target.value})}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-12 outline-none focus:border-primary text-gray-900" 
              value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              required 
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-white rounded-xl py-4 font-bold shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" /> : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-8 text-gray-600">
          Don't have an account? <Link href="/signup" className="text-primary font-bold hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}
