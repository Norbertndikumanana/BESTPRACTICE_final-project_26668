"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { AlertCircle, User, MessageCircle, Calendar, Loader2, CheckCircle } from 'lucide-react';

export default function AdminReportsPage() {
  const { token, user } = useAuth();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/v1/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchReports();
  }, [token]);

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={48} /></div>;
  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
         <h2 className="text-2xl font-black text-gray-900">User Complaints & Reports</h2>
         <p className="text-gray-500 mt-1">Review issues reported by the community.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {reports.length === 0 ? (
          <div className="bg-white p-20 rounded-3xl border-2 border-dashed border-gray-100 text-center">
             <CheckCircle className="mx-auto text-green-200 mb-4" size={64} />
             <h3 className="text-xl font-bold text-gray-400">All clear! No reports pending.</h3>
          </div>
        ) : (
          reports.map((r) => (
            <div key={r.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 hover:shadow-md transition-all">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-red-600 font-bold bg-red-50 w-fit px-3 py-1 rounded-full text-xs">
                  <AlertCircle size={14} />
                  Pending Review
                </div>
                
                <h3 className="text-xl font-bold text-gray-900">"{r.reason}"</h3>
                
                <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-primary" />
                    <span className="font-bold text-gray-700">Reporter:</span> {r.reporter.username}
                  </div>
                  <div className="flex items-center gap-2">
                     <AlertCircle size={16} className="text-red-500" />
                     <span className="font-bold text-gray-700">Against:</span> {r.reportedUser.username}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:shadow-lg transition-all">
                  Take Action
                </button>
                <button className="px-6 py-3 bg-gray-50 text-gray-500 rounded-xl font-bold hover:bg-gray-100 transition-all">
                  Dismiss
                </button>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
