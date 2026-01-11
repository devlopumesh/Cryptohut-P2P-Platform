"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

interface UserInfo {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  kycStatus: "pending" | "approved" | "rejected";
  inrtBalance: number;
  usdtBalance: number;
  joinDate: string;
  lastLogin: string;
  status: "active" | "suspended" | "blocked";
  totalTransactions: number;
  totalVolume: number;
}

export default function UsersPage() {
  const { user } = useAuthStore();
  const [users, setUsers] = useState<UserInfo[]>([
    {
      id: "user_001",
      userId: "USR-001",
      name: "Arjun Singh",
      email: "arjun@example.com",
      phone: "+91-9000000001",
      role: "User",
      kycStatus: "approved",
      inrtBalance: 50000,
      usdtBalance: 600,
      joinDate: "2024-01-15",
      lastLogin: "2024-12-01 14:30",
      status: "active",
      totalTransactions: 45,
      totalVolume: 500000,
    },
    {
      id: "user_002",
      userId: "USR-002",
      name: "Sneha Verma",
      email: "sneha@example.com",
      phone: "+91-9000000002",
      role: "User",
      kycStatus: "approved",
      inrtBalance: 75000,
      usdtBalance: 900,
      joinDate: "2024-02-20",
      lastLogin: "2024-11-30 10:15",
      status: "active",
      totalTransactions: 67,
      totalVolume: 750000,
    },
    {
      id: "user_003",
      userId: "USR-003",
      name: "Vikram Desai",
      email: "vikram@example.com",
      phone: "+91-9000000003",
      role: "User",
      kycStatus: "pending",
      inrtBalance: 25000,
      usdtBalance: 300,
      joinDate: "2024-11-10",
      lastLogin: "2024-12-01 09:45",
      status: "active",
      totalTransactions: 5,
      totalVolume: 50000,
    },
    {
      id: "user_004",
      userId: "USR-004",
      name: "Priya Nair",
      email: "priya@example.com",
      phone: "+91-9000000004",
      role: "User",
      kycStatus: "approved",
      inrtBalance: 100000,
      usdtBalance: 1200,
      joinDate: "2024-03-05",
      lastLogin: "2024-10-15 16:20",
      status: "suspended",
      totalTransactions: 120,
      totalVolume: 1200000,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterKyc, setFilterKyc] = useState("all");
  const [selectedUser, setSelectedUser] = useState<UserInfo | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.userId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = filterStatus === "all" || u.status === filterStatus;
    const matchKyc = filterKyc === "all" || u.kycStatus === filterKyc;

    return matchSearch && matchStatus && matchKyc;
  });

  const updateUserStatus = (id: string, newStatus: string) => {
    setUsers(
      users.map((u) => (u.id === id ? { ...u, status: newStatus as any } : u))
    );
    if (selectedUser?.id === id) {
      setSelectedUser({ ...selectedUser, status: newStatus as any });
    }
  };

  const updateKycStatus = (id: string, newStatus: string) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, kycStatus: newStatus as any } : u
      )
    );
    if (selectedUser?.id === id) {
      setSelectedUser({ ...selectedUser, kycStatus: newStatus as any });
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
            <h1 className="text-3xl font-bold text-white">User Management</h1>
            <p className="text-slate-300 mt-1">View all users, manage KYC status, and monitor user activity</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Users</p>
            <p className="text-3xl font-bold text-white">{users.length}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Active Users</p>
            <p className="text-3xl font-bold text-green-400">
              {users.filter((u) => u.status === "active").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">KYC Approved</p>
            <p className="text-3xl font-bold text-blue-400">
              {users.filter((u) => u.kycStatus === "approved").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Platform Volume</p>
            <p className="text-3xl font-bold text-yellow-400">
              ₹{(users.reduce((sum, u) => sum + u.totalVolume, 0) / 100000).toFixed(1)}L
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

        {/* Users Table */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold text-white">User ID</th>
                  <th className="px-6 py-4 font-semibold text-white">Name</th>
                  <th className="px-6 py-4 font-semibold text-white">Email</th>
                  <th className="px-6 py-4 font-semibold text-white">KYC Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Account Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Balance (INRT)</th>
                  <th className="px-6 py-4 font-semibold text-white">Transactions</th>
                  <th className="px-6 py-4 font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-600 transition">
                    <td className="px-6 py-4 font-mono text-blue-300">{u.userId}</td>
                    <td className="px-6 py-4 text-white font-medium">{u.name}</td>
                    <td className="px-6 py-4 text-slate-300 text-sm">{u.email}</td>
                    <td className="px-6 py-4">
                      <select
                        value={u.kycStatus}
                        onChange={(e) => updateKycStatus(u.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-none ${
                          kycColors[u.kycStatus]
                        }`}
                      >
                        <option value="approved">Approved</option>
                        <option value="pending">Pending</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={u.status}
                        onChange={(e) => updateUserStatus(u.id, e.target.value)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-none ${
                          statusColors[u.status]
                        }`}
                      >
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                        <option value="blocked">Blocked</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      ₹{u.inrtBalance.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
                        {u.totalTransactions}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedUser(u);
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

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-300 text-lg">No users found matching your filters</p>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {showDetailsModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-600 max-w-2xl w-full shadow-2xl">
            <div className="bg-slate-800 border-b border-slate-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">User Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Personal Info */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-300 text-sm">User ID</p>
                    <p className="text-white font-mono font-semibold text-lg">
                      {selectedUser.userId}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Name</p>
                    <p className="text-white font-semibold text-lg">
                      {selectedUser.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Email</p>
                    <p className="text-white">{selectedUser.email}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Phone</p>
                    <p className="text-white">{selectedUser.phone}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Join Date</p>
                    <p className="text-white">{selectedUser.joinDate}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Last Login</p>
                    <p className="text-white">{selectedUser.lastLogin}</p>
                  </div>
                </div>
              </div>

              {/* Wallet Balance */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Wallet Balance</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">INRT Balance</p>
                    <p className="text-2xl font-bold text-blue-400">
                      ₹{selectedUser.inrtBalance.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">USDT Balance</p>
                    <p className="text-2xl font-bold text-green-400">
                      ${selectedUser.usdtBalance.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Activity */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Activity</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-300 text-sm">Total Transactions</p>
                    <p className="text-white font-semibold text-lg">
                      {selectedUser.totalTransactions}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Total Volume</p>
                    <p className="text-white font-semibold text-lg">
                      ₹{selectedUser.totalVolume.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Actions */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Account Status</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                    <span className="text-slate-300">KYC Status</span>
                    <select
                      value={selectedUser.kycStatus}
                      onChange={(e) => {
                        updateKycStatus(selectedUser.id, e.target.value);
                        setSelectedUser({
                          ...selectedUser,
                          kycStatus: e.target.value as any,
                        });
                      }}
                      className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                        kycColors[selectedUser.kycStatus]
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
                      value={selectedUser.status}
                      onChange={(e) => {
                        updateUserStatus(selectedUser.id, e.target.value);
                        setSelectedUser({
                          ...selectedUser,
                          status: e.target.value as any,
                        });
                      }}
                      className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                        statusColors[selectedUser.status]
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
