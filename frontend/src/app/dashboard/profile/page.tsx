"use client";

import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Lock, Save, Loader2, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const { user, token, login } = useAuth();
  const [form, setForm] = useState({
    username: user?.username || '',
    fullName: user?.fullName || '',
    email: user?.email || '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('http://localhost:8080/api/v1/auth/profile', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Optionally update local context if backend returns new user data
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
         <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-black mx-auto mb-4 shadow-xl">
           {user.username[0].toUpperCase()}
         </div>
         <h2 className="text-3xl font-black text-gray-900">{user.username}</h2>
         <p className="text-gray-500 mt-1 uppercase tracking-widest text-xs font-bold">{user.role}</p>
      </div>

      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
          <User className="text-primary" />
          Update Basic Information
        </h3>

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-gray-50 border border-gray-100 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary transition-all"
                  value={form.fullName}
                  onChange={(e) => setForm({...form, fullName: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  className="w-full bg-gray-50 border border-gray-100 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary transition-all"
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-2">Update Password (Leave blank to keep current)</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="New secret password"
                className="w-full bg-gray-50 border border-gray-100 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary transition-all"
                value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : (success ? <CheckCircle /> : <Save />)}
            {success ? "Profile Saved!" : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
