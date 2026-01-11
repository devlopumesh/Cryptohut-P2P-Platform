"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

interface MerchantInfo {
  id: string;
  merchantId: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  kycStatus: "pending" | "approved" | "rejected";
  rating: number;
  totalTransactions: number;
  totalVolume: number;
  status: "active" | "suspended" | "blocked";
  joinDate: string;
  lastActivity: string;
  commissionEarned: number;
  employeePermission: string;
}

export default function MerchantsPage() {
  const { user } = useAuthStore();
  const [merchants, setMerchants] = useState<MerchantInfo[]>([
    {
      id: "mrch_001",
      merchantId: "MRCH-001",
      name: "Raj Electronics",
      email: "raj@electronics.com",
      phone: "+91-9876543220",
      businessName: "Raj Electronics Private Ltd",
      kycStatus: "approved",
      rating: 4.8,
      totalTransactions: 234,
      totalVolume: 2500000,
      status: "active",
      joinDate: "2024-01-01",
      lastActivity: "2024-12-01 15:45",
      commissionEarned: 125000,
      employeePermission: "KYC-EMP-001",
    },
    {
      id: "mrch_002",
      merchantId: "MRCH-002",
      name: "Fashion Hub",
      email: "contact@fashionhub.com",
      phone: "+91-9876543221",
      businessName: "Fashion Hub India",
      kycStatus: "approved",
      rating: 4.5,
      totalTransactions: 567,
      totalVolume: 5600000,
      status: "active",
      joinDate: "2023-12-15",
      lastActivity: "2024-12-01 14:20",
      commissionEarned: 280000,
      employeePermission: "KYC-EMP-002",
    },
    {
      id: "mrch_003",
      merchantId: "MRCH-003",
      name: "Tech Store",
      email: "sales@techstore.com",
      phone: "+91-9876543222",
      businessName: "Tech Store Solutions",
      kycStatus: "pending",
      rating: 4.2,
      totalTransactions: 123,
      totalVolume: 1200000,
      status: "active",
      joinDate: "2024-06-20",
      lastActivity: "2024-11-28 10:15",
      commissionEarned: 60000,
      employeePermission: "Pending",
    },
    {
      id: "mrch_004",
      merchantId: "MRCH-004",
      name: "Home Essentials",
      email: "info@homeessentials.com",
      phone: "+91-9876543223",
      businessName: "Home Essentials Ltd",
      kycStatus: "approved",
      rating: 4.0,
      totalTransactions: 89,
      totalVolume: 850000,
      status: "suspended",
      joinDate: "2024-04-10",
      lastActivity: "2024-11-15 08:30",
      commissionEarned: 42500,
      employeePermission: "KYC-EMP-001",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterKyc, setFilterKyc] = useState("all");
  const [selectedMerchant, setSelectedMerchant] = useState<MerchantInfo | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredMerchants = merchants.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.merchantId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = filterStatus === "all" || m.status === filterStatus;
    const matchKyc = filterKyc === "all" || m.kycStatus === filterKyc;

    return matchSearch && matchStatus && matchKyc;
  });

  const updateMerchantStatus = (id: string, newStatus: string) => {
    setMerchants(
      merchants.map((m) =>
        m.id === id ? { ...m, status: newStatus as any } : m
      )
    );
    if (selectedMerchant?.id === id) {
      setSelectedMerchant({ ...selectedMerchant, status: newStatus as any });
    }
  };

  const updateMerchantKyc = (id: string, newStatus: string) => {
    setMerchants(
      merchants.map((m) =>
        m.id === id ? { ...m, kycStatus: newStatus as any } : m
      )
    );
    if (selectedMerchant?.id === id) {
      setSelectedMerchant({ ...selectedMerchant, kycStatus: newStatus as any });
    }
  };

  const grantPermission = (id: string, employeeId: string) => {
    setMerchants(
      merchants.map((m) =>
        m.id === id ? { ...m, employeePermission: employeeId } : m
      )
    );
    if (selectedMerchant?.id === id) {
      setSelectedMerchant({
        ...selectedMerchant,
        employeePermission: employeeId,
      });
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Unauthorized</h1>
          <Link href="/" className="text-blue-400 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-800",
    suspended: "bg-yellow-100 text-yellow-800",
    blocked: "bg-red-100 text-red-800",
  };

  const kycColors: Record<string, string> = {
    approved: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    rejected: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pb-12">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div>
            <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">Merchant Management</h1>
            <p className="text-slate-300 mt-1">View merchants, manage activity, and track transactions</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Merchants</p>
            <p className="text-3xl font-bold text-white">{merchants.length}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Active Merchants</p>
            <p className="text-3xl font-bold text-green-400">
              {merchants.filter((m) => m.status === "active").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">KYC Approved</p>
            <p className="text-3xl font-bold text-blue-400">
              {merchants.filter((m) => m.kycStatus === "approved").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Commission</p>
            <p className="text-3xl font-bold text-yellow-400">
              ₹{(merchants.reduce((sum, m) => sum + m.commissionEarned, 0) / 100000).toFixed(1)}L
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-700 rounded-xl p-6 border border-slate-600 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="blocked">Blocked</option>
            </select>
            <select
              value={filterKyc}
              onChange={(e) => setFilterKyc(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All KYC Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              Export Data
            </button>
          </div>
        </div>

        {/* Merchants Table */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold text-white">Merchant ID</th>
                  <th className="px-6 py-4 font-semibold text-white">Business Name</th>
                  <th className="px-6 py-4 font-semibold text-white">KYC Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Rating</th>
                  <th className="px-6 py-4 font-semibold text-white">Transactions</th>
                  <th className="px-6 py-4 font-semibold text-white">Volume</th>
                  <th className="px-6 py-4 font-semibold text-white">Account Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {filteredMerchants.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-600 transition">
                    <td className="px-6 py-4 font-mono text-blue-300">{m.merchantId}</td>
                    <td className="px-6 py-4 text-white font-medium">{m.businessName}</td>
                    <td className="px-6 py-4">
                      <select
                        value={m.kycStatus}
                        onChange={(e) => updateMerchantKyc(m.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-none ${
                          kycColors[m.kycStatus]
                        }`}
                      >
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-yellow-400 font-semibold">★ {m.rating}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
                        {m.totalTransactions}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      ₹{(m.totalVolume / 100000).toFixed(1)}L
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={m.status}
                        onChange={(e) => updateMerchantStatus(m.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-none ${
                          statusColors[m.status]
                        }`}
                      >
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                        <option value="blocked">Blocked</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedMerchant(m);
                          setShowDetailsModal(true);
                        }}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredMerchants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-300 text-lg">No merchants found matching your filters</p>
          </div>
        )}
      </div>

      {/* Merchant Details Modal */}
      {showDetailsModal && selectedMerchant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-600 max-w-3xl w-full max-h-96 overflow-y-auto shadow-2xl">
            <div className="bg-slate-800 border-b border-slate-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Merchant Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Business Info */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Business Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-300 text-sm">Merchant ID</p>
                    <p className="text-white font-mono font-semibold">
                      {selectedMerchant.merchantId}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Business Name</p>
                    <p className="text-white font-semibold">
                      {selectedMerchant.businessName}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Contact Person</p>
                    <p className="text-white">{selectedMerchant.name}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Email</p>
                    <p className="text-white">{selectedMerchant.email}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Phone</p>
                    <p className="text-white">{selectedMerchant.phone}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Join Date</p>
                    <p className="text-white">{selectedMerchant.joinDate}</p>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Performance Metrics</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Rating</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      ★ {selectedMerchant.rating}
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Total Transactions</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {selectedMerchant.totalTransactions}
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Total Volume</p>
                    <p className="text-2xl font-bold text-green-400">
                      ₹{(selectedMerchant.totalVolume / 100000).toFixed(1)}L
                    </p>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Employee Permission</h3>
                <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                  <p className="text-slate-300 text-sm mb-2">Assigned to Employee</p>
                  <select
                    value={selectedMerchant.employeePermission}
                    onChange={(e) => grantPermission(selectedMerchant!.id, e.target.value)}
                    className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="KYC-EMP-001">KYC-EMP-001 (Rajesh Kumar)</option>
                    <option value="KYC-EMP-002">KYC-EMP-002 (Priya Sharma)</option>
                    <option value="KYC-EMP-003">KYC-EMP-003 (Amit Patel)</option>
                    <option value="Pending">Pending Assignment</option>
                  </select>
                </div>
              </div>

              {/* Status Updates */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Status Management</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                    <span className="text-slate-300">KYC Status</span>
                    <select
                      value={selectedMerchant.kycStatus}
                      onChange={(e) => {
                        updateMerchantKyc(selectedMerchant.id, e.target.value);
                        setSelectedMerchant({
                          ...selectedMerchant,
                          kycStatus: e.target.value as any,
                        });
                      }}
                      className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                        kycColors[selectedMerchant.kycStatus]
                      }`}
                    >
                      <option value="approved">Approved</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                    <span className="text-slate-300">Account Status</span>
                    <select
                      value={selectedMerchant.status}
                      onChange={(e) => {
                        updateMerchantStatus(selectedMerchant.id, e.target.value);
                        setSelectedMerchant({
                          ...selectedMerchant,
                          status: e.target.value as any,
                        });
                      }}
                      className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                        statusColors[selectedMerchant.status]
                      }`}
                    >
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                      <option value="blocked">Blocked</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowDetailsModal(false)}
                className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
