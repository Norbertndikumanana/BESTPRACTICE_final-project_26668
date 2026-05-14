"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { ShoppingBag, Search, Filter, ShoppingCart, Loader2, CheckCircle, AlertTriangle, X } from 'lucide-react';

export default function MarketplacePage() {
  const { token, user } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [reportingUser, setReportingUser] = useState<any | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/v1/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (token) fetchProducts();
  }, [token]);

  const handleReport = async () => {
    if (!reportReason) return;
    setIsSubmittingReport(true);
    try {
      await axios.post('http://localhost:8080/api/v1/reports', {
        reportedUserId: reportingUser.id,
        reason: reportReason
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("User has been reported to administration.");
      setReportingUser(null);
      setReportReason("");
    } catch (err) {
      alert("Failed to send report.");
    } finally {
      setIsSubmittingReport(false);
    }
  };

  const handlePurchase = async (product: any) => {
    setBuyingId(product.id);
    try {
      await axios.post('http://localhost:8080/api/v1/orders', {
        productId: product.id,
        quantity: 1 // Default purchase quantity for now
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Order request sent! Waiting for Industry Owner to confirm.");
      // Refresh products or handle UI state
    } catch (err) {
      console.error(err);
      alert("Purchase failed. Check stock availability.");
    } finally {
      setBuyingId(null);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Trade Marketplace</h2>
           <p className="text-gray-500 mt-1">Discover and acquire goods from verified partners.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-white border border-gray-200 py-3 pl-12 pr-4 rounded-xl outline-none focus:border-primary text-gray-900" 
            />
          </div>
          <button className="bg-white border border-gray-200 p-3 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
        {Array.isArray(products) && products.map((product) => (
          <div key={product.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all flex flex-col">
            <div className="h-56 bg-gray-100 flex items-center justify-center relative overflow-hidden">
               {product.imageUrl ? (
                 <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
               ) : (
                 <ShoppingBag className="text-gray-300" size={64} />
               )}
               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-primary font-bold px-4 py-2 rounded-xl shadow-lg border border-white/20">
                 ${product.unitPrice}
               </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 line-clamp-1">{product.name}</h4>
                  <p className="text-sm text-primary font-medium mt-1">Industry: {product.industry.fullName || product.industry.username}</p>
                </div>
              </div>

              <p className="text-gray-500 text-sm line-clamp-2 mb-6 flex-1">{product.description}</p>

              <div className="space-y-4">
                <div className="flex justify-between text-xs text-gray-400 uppercase font-bold tracking-widest">
                   <span>Expires</span>
                   <span className="text-gray-600">{product.expiryDate}</span>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handlePurchase(product)}
                    disabled={buyingId === product.id}
                    className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all active:scale-95 disabled:bg-gray-400"
                  >
                    {buyingId === product.id ? <Loader2 className="animate-spin" /> : (
                      <>
                        <ShoppingCart size={18} /> Purchase
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => setReportingUser(product.industry)}
                    className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all"
                  >
                    <AlertTriangle size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reporting Modal */}
      {reportingUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-10 shadow-2xl relative animate-in zoom-in duration-300">
            <button onClick={() => setReportingUser(null)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><X /></button>
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-2xl font-black text-gray-900">Report Business</h3>
              <p className="text-gray-500 mt-1">Submit a complaint for: <span className="font-bold text-primary">{reportingUser.fullName || reportingUser.username}</span></p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-2">Reason for Report</label>
                <textarea 
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl outline-none focus:border-red-500 transition-all"
                  placeholder="Describe the issue (e.g., fraudulent goods, incorrect pricing)..."
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                />
              </div>

              <button 
                onClick={handleReport}
                disabled={isSubmittingReport || !reportReason}
                className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-all disabled:opacity-50"
              >
                {isSubmittingReport ? <Loader2 className="animate-spin" /> : "Submit Report"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
