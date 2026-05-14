"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Package, Shield, TrendingUp, ArrowRight, Layers, Bell } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Layers className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold text-primary">Trade Bridge</span>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/login" className="text-gray-600 hover:text-primary font-medium">Log in</Link>
          <Link href="/signup" className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-opacity-90 transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-8 text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8"
        >
          Seamless <span className="gradient-text">Supply Chain</span> Management.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-600 mb-12 leading-relaxed"
        >
          Trade Bridge connects Industries, Suppliers, and Buyers in one unified platform. 
          Real-time stock tracking, automated transfers, and intelligent expiry notifications.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-4"
        >
          <button className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold flex items-center gap-2 hover:shadow-xl transition-all">
            Explore Marketplace <ArrowRight size={20} />
          </button>
          <button className="border border-gray-200 text-gray-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50">
            How it works
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<Package className="text-primary" />}
            title="Industry-to-Supplier"
            description="Industries publish goods directly. Suppliers purchase and stock is automatically shifted to their dashboard."
          />
          <FeatureCard 
            icon={<TrendingUp className="text-primary" />}
            title="Real-time Stock"
            description="Dynamic inventory tracking with manufacturing and expiry dates integrated for every product."
          />
          <FeatureCard 
            icon={<Bell className="text-primary" />}
            title="Smart Alerts"
            description="Receive instant notifications when stock is low or items are approaching their expiration date."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: String, description: String }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4 text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
