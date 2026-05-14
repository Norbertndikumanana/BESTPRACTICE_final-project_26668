"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Loader2, ArrowLeft, ShieldCheck, KeyRound } from 'lucide-react';
import axios from 'axios';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); // 1: Email, 2: OTP & New PW
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await axios.post('http://localhost:8080/api/v1/auth/forgot-password', { email });
      setStep(2);
      setMessage("Check your email! We sent a reset code.");
    } catch (err: any) {
      alert("Email not found or server error.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/v1/auth/reset-password', {
        email,
        otp,
        newPassword
      });
      alert("Password reset successfully! You can now log in.");
      router.push('/login');
    } catch (err: any) {
      alert("Invalid code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 text-gray-900">
      <div className="max-w-md w-full glass p-10 rounded-3xl shadow-2xl">
        <Link href="/login" className="flex items-center gap-2 text-gray-400 hover:text-primary mb-8 transition-colors">
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            {step === 1 ? <Mail size={32} /> : <KeyRound size={32} />}
          </div>
          <h2 className="text-3xl font-black text-gray-900">
            {step === 1 ? "Reset Password" : "Create New Password"}
          </h2>
          <p className="text-gray-500 mt-2">
            {step === 1 
              ? "Enter your email and we'll send you a recovery code." 
              : `Enter the code sent to ${email}`}
          </p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl text-center font-medium animate-in fade-in zoom-in">
             {message}
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Send Reset Code"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                <input 
                  type="text" 
                  maxLength={6}
                  placeholder="6-digit Code" 
                  className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary tracking-widest font-black"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  placeholder="New Secret Password" 
                  className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-primary"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Verify & Reset"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
