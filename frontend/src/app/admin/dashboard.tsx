// Admin Dashboard
"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/stores/authstore";

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Unauthorized Access</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">Admin Control Panel</h1>
              <p className="text-slate-300 mt-1">Platform Administrator • Full Authority</p>
            </div>
            <Link href="/" className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition">
              Logout
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total Users", value: "2,345", icon: "👥", bg: "#2563eb", bgTo: "#1d4ed8" },
            { label: "Active Merchants", value: "456", icon: "🏪", bg: "#b45309", bgTo: "#92400e" },
            { label: "Daily Transactions", value: "$1.2M", icon: "💱", bg: "#16a34a", bgTo: "#15803d" },
            { label: "Platform Fees", value: "$12,450", icon: "💰", bg: "#9333ea", bgTo: "#7e22ce" },
          ].map((metric, idx) => (
            <div 
              key={idx} 
              className="rounded-xl p-6 text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${metric.bg}, ${metric.bgTo})` }}
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <p className="text-sm opacity-80 mb-1">{metric.label}</p>
              <p className="text-2xl font-bold">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs Navigation */}
        <div className="flex gap-4 mb-8 border-b border-slate-600 overflow-x-auto">
          {[
            { id: "overview", label: "Overview" },
            { id: "users", label: "User Management" },
            { id: "merchants", label: "Merchant Management" },
            { id: "transactions", label: "Transactions" },
            { id: "kyc", label: "KYC Management" },
            { id: "employees", label: "Employee Management" },
            { id: "reports", label: "Reports" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold transition border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-slate-300 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "users" && <UserManagementTab />}
          {activeTab === "merchants" && <MerchantManagementTab />}
          {activeTab === "transactions" && <TransactionsTab />}
          {activeTab === "kyc" && <KYCManagementTab />}
          {activeTab === "employees" && <EmployeeManagementTab />}
          {activeTab === "reports" && <ReportsTab />}
        </div>
      </div>
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg">
        <h3 className="text-xl font-bold text-white mb-6">Platform Statistics</h3>
        <div className="space-y-4 text-slate-300">
          <div className="flex justify-between">
            <span>Total Platform Volume</span>
            <span className="font-bold text-green-400">$50.2M</span>
          </div>
          <div className="flex justify-between">
            <span>Total Platform Fees Collected</span>
            <span className="font-bold text-green-400">$125,450</span>
          </div>
          <div className="flex justify-between">
            <span>Active Trading Pairs</span>
            <span className="font-bold text-blue-400">6</span>
          </div>
          <div className="flex justify-between">
            <span>Average Transaction Time</span>
            <span className="font-bold text-yellow-400">2.3 min</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg">
        <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
        <div className="space-y-3">
          <Link href="/admin/users" className="block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-center">
            Manage Users
          </Link>
          <Link href="/admin/merchants" className="block px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition text-center">
            Manage Merchants
          </Link>
          <Link href="/admin/employees" className="block px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition text-center">
            Register KYC Employees
          </Link>
        </div>
      </div>
    </div>
  );
}

function UserManagementTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">👥 User Management</h3>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded">Active</span>
      </div>
      <p className="text-slate-300 mb-6">View all users, suspend accounts, manage KYC status, monitor activity, and track user wallets.</p>
      <div className="space-y-3">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Total Users</span>
          <span className="text-white font-semibold">2,345</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>KYC Approved</span>
          <span className="text-green-400 font-semibold">1,890</span>
        </div>
      </div>
      <Link href="/admin/users" className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
        Go to User Management →
      </Link>
    </div>
  );
}

function MerchantManagementTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">🏪 Merchant Management</h3>
        <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded">Active</span>
      </div>
      <p className="text-slate-300 mb-6">Verify merchants, review ratings, assign employees, suspend/ban merchants, and manage permissions.</p>
      <div className="space-y-3">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Active Merchants</span>
          <span className="text-white font-semibold">456</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>Total Commission</span>
          <span className="text-yellow-400 font-semibold">₹45.2L</span>
        </div>
      </div>
      <Link href="/admin/merchants" className="inline-block mt-6 px-6 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition">
        Go to Merchant Management →
      </Link>
    </div>
  );
}

function TransactionsTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">💱 Transaction Monitoring</h3>
        <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs font-semibold rounded">Live</span>
      </div>
      <p className="text-slate-300 mb-6">Monitor all transactions between users & merchants, track disputes, review refunds, and collect fees.</p>
      <div className="space-y-3">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Daily Transactions</span>
          <span className="text-white font-semibold">1,234</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>Platform Volume</span>
          <span className="text-green-400 font-semibold">$1.2M</span>
        </div>
      </div>
      <Link href="/admin/transactions" className="inline-block mt-6 px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
        Go to Transaction Monitoring →
      </Link>
    </div>
  );
}

function KYCManagementTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">📋 KYC Management</h3>
        <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-semibold rounded">Pending</span>
      </div>
      <p className="text-slate-300 mb-6">Review KYC submissions, approve/reject applications, manage employee assignments, and monitor verification status.</p>
      <div className="space-y-3">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Pending Approvals</span>
          <span className="text-yellow-400 font-semibold">47</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>Total Approvals</span>
          <span className="text-green-400 font-semibold">2,178</span>
        </div>
      </div>
      <Link href="/admin/kyc" className="inline-block mt-6 px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
        Go to KYC Management →
      </Link>
    </div>
  );
}

function EmployeeManagementTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">👔 Employee Management</h3>
        <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs font-semibold rounded">Managed</span>
      </div>
      <p className="text-slate-300 mb-6">Register new employees, create login credentials, assign permissions, manage roles, and monitor employee activity.</p>
      <div className="bg-slate-800 rounded-lg p-4 border border-slate-600 mb-6">
        <h4 className="text-white font-semibold mb-3">Active KYC Officers</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Rajesh Kumar (KYC-EMP-001)</span>
            <span className="text-green-400 font-semibold">✓ Active</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Priya Sharma (KYC-EMP-002)</span>
            <span className="text-green-400 font-semibold">✓ Active</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Amit Patel (KYC-EMP-003)</span>
            <span className="text-yellow-400 font-semibold">⊘ Inactive</span>
          </div>
        </div>
      </div>
      <Link href="/admin/employee" className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
        Go to Employee Management →
      </Link>
    </div>
  );
}

function ReportsTab() {
  return (
    <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg hover:shadow-2xl transition">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white">📊 Reports & Analytics</h3>
        <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-semibold rounded">Daily</span>
      </div>
      <p className="text-slate-300 mb-6">Generate platform reports, view analytics, monitor performance metrics, track trends, and export data.</p>
      <div className="space-y-3">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Platform Health</span>
          <span className="text-green-400 font-semibold">Excellent</span>
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>System Uptime</span>
          <span className="text-white font-semibold">99.9%</span>
        </div>
      </div>
      <Link href="/admin/reports" className="inline-block mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
        Go to Reports →
      </Link>
    </div>
  );
}
