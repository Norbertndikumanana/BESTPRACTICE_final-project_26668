"use client";

import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { Package, DollarSign, Image as ImageIcon, Calendar, CheckCircle, Loader2 } from 'lucide-react';

export default function CreateProductPage() {
  const { token, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    unitPrice: '',
    manufacturingDate: '',
    expiryDate: '',
    initialStock: '100'
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      alert("Please select an image first.");
      return;
    }
    
    setLoading(true);
    setSuccess(false);
    
    const formData = new FormData();
    formData.append('image', image);
    formData.append('product', JSON.stringify({
      ...form,
      unitPrice: parseFloat(form.unitPrice),
      initialStock: parseInt(form.initialStock)
    }));

    try {
      await axios.post('http://localhost:8080/api/v1/products', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccess(true);
      setForm({
        name: '',
        description: '',
        unitPrice: '',
        manufacturingDate: '',
        expiryDate: '',
        initialStock: '100'
      });
      setImage(null);
      setImagePreview(null);
    } catch (err) {
      alert("Failed to create product.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;
  if (user?.role !== 'INDUSTRY') return <div className="p-10 text-center text-gray-500">Only Industry owners can publish goods.</div>;

  return (
    <div className="max-w-3xl">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
          <Package className="text-primary" /> Publish New Goods
        </h2>

        {success && (
          <div className="mb-8 p-4 bg-green-50 text-green-700 rounded-xl flex items-center gap-3 border border-green-100">
            <CheckCircle size={20} /> Product published successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Product Name</label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-200 py-4 px-4 rounded-xl outline-none focus:border-primary text-gray-900"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Unit Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="number" 
                  step="0.01"
                  className="w-full bg-gray-50 border border-gray-200 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary text-gray-900"
                  value={form.unitPrice}
                  onChange={(e) => setForm({...form, unitPrice: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
            <textarea 
              className="w-full bg-gray-50 border border-gray-200 py-4 px-4 rounded-xl outline-none focus:border-primary text-gray-900 h-32"
              value={form.description}
              onChange={(e) => setForm({...form, description: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Manufacturing Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-gray-50 border border-gray-200 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary text-gray-900"
                    value={form.manufacturingDate}
                    onChange={(e) => setForm({...form, manufacturingDate: e.target.value})}
                    required
                  />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Expiry Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    className="w-full bg-gray-50 border border-gray-200 py-4 pl-12 pr-4 rounded-xl outline-none focus:border-primary text-gray-900"
                    value={form.expiryDate}
                    onChange={(e) => setForm({...form, expiryDate: e.target.value})}
                    required
                  />
                </div>
             </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-gray-700 ml-1">Product Image</label>
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="text-gray-300" size={32} />
                )}
              </div>
              <div className="flex-1">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="product-image"
                />
                <label 
                  htmlFor="product-image" 
                  className="inline-block bg-white border border-gray-200 py-3 px-6 rounded-xl font-semibold cursor-pointer hover:bg-gray-50 transition-all text-sm"
                >
                  {image ? "Change Picture" : "Choose Picture"}
                </label>
                <p className="text-xs text-gray-500 mt-2">Recommended: Square image, max 2MB</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Initial Stock Quantity</label>
            <input 
              type="number" 
              className="w-full bg-gray-50 border border-gray-200 py-4 px-4 rounded-xl outline-none focus:border-primary text-gray-900"
              value={form.initialStock}
              onChange={(e) => setForm({...form, initialStock: e.target.value})}
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Publish Goods"}
          </button>
        </form>
      </div>
    </div>
  );
}
