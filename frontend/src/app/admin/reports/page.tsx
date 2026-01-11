"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

export default function ReportsPage() {
  const { user } = useAuthStore();
  const [reportType, setReportType] = useState("overview");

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pb-12">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div>
            <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">Reports & Analytics</h1>
            <p className="text-slate-300 mt-1">Generate and view platform analytics, metrics, and performance reports</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 border border-blue-500 shadow-lg">
            <p className="text-blue-100 text-sm mb-2">Total Platform Volume</p>
            <p className="text-4xl font-bold text-white">$50.2M</p>
            <p className="text-blue-200 text-xs mt-2">↑ 12% from last month</p>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 border border-green-500 shadow-lg">
            <p className="text-green-100 text-sm mb-2">Daily Transactions</p>
            <p className="text-4xl font-bold text-white">1,234</p>
            <p className="text-green-200 text-xs mt-2">↑ 8% from yesterday</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 border border-purple-500 shadow-lg">
            <p className="text-purple-100 text-sm mb-2">Active Users</p>
            <p className="text-4xl font-bold text-white">2,345</p>
            <p className="text-purple-200 text-xs mt-2">↑ 5% from last week</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-xl p-6 border border-yellow-500 shadow-lg">
            <p className="text-yellow-100 text-sm mb-2">Platform Revenue</p>
            <p className="text-4xl font-bold text-white">$125.4K</p>
            <p className="text-yellow-200 text-xs mt-2">↑ 15% from last month</p>
          </div>
        </div>

        {/* Report Generator */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Generate Reports</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { id: "overview", label: "Platform Overview", icon: "📊" },
              { id: "users", label: "User Activity Report", icon: "👥" },
              { id: "merchants", label: "Merchant Performance", icon: "🏪" },
              { id: "transactions", label: "Transaction History", icon: "💱" },
              { id: "kyc", label: "KYC Statistics", icon: "📋" },
              { id: "revenue", label: "Revenue Report", icon: "💰" },
            ].map((report) => (
              <button
                key={report.id}
                onClick={() => setReportType(report.id)}
                className={`p-6 rounded-lg font-semibold transition text-left ${
                  reportType === report.id
                    ? "bg-blue-600 text-white border-2 border-blue-400"
                    : "bg-slate-600 text-slate-100 border-2 border-slate-500 hover:border-slate-400"
                }`}
              >
                <span className="text-2xl mb-2 block">{report.icon}</span>
                {report.label}
              </button>
            ))}
          </div>
        </div>

        {/* Platform Overview Report */}
        {reportType === "overview" && (
          <div className="space-y-6">
            <div className="bg-slate-700 rounded-xl border border-slate-600 p-8">
              <h3 className="text-xl font-bold text-white mb-6">Platform Health Status</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-300">System Uptime</span>
                    <span className="text-2xl font-bold text-green-400">99.9%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "99.9%" }}></div>
                  </div>
                </div>
                <div className="bg-slate-800 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-300">Average Response Time</span>
                    <span className="text-2xl font-bold text-blue-400">145ms</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-700 rounded-xl border border-slate-600 p-8">
              <h3 className="text-xl font-bold text-white mb-6">Monthly Performance</h3>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-slate-800 rounded-lg p-4">
                  <p className="text-slate-300 text-sm mb-2">New Users</p>
                  <p className="text-3xl font-bold text-green-400">340</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-4">
                  <p className="text-slate-300 text-sm mb-2">New Merchants</p>
                  <p className="text-3xl font-bold text-blue-400">45</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-4">
                  <p className="text-slate-300 text-sm mb-2">Total Transactions</p>
                  <p className="text-3xl font-bold text-purple-400">37,020</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Export Options */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 p-8 mt-8">
          <h3 className="text-xl font-bold text-white mb-6">Export Options</h3>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
              📥 Export as PDF
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              📊 Export as Excel
            </button>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
              📋 Export as CSV
            </button>
            <button className="px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition">
              📧 Email Report
            </button>
            <button className="px-6 py-3 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-500 transition">
              🔄 Schedule Report
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 p-8 mt-8">
          <h3 className="text-xl font-bold text-white mb-6">Quick Statistics Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-lg">
              <span className="text-slate-300">Total Platform Users</span>
              <span className="text-2xl font-bold text-white">12,450</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-lg">
              <span className="text-slate-300">Active Merchants</span>
              <span className="text-2xl font-bold text-white">789</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-lg">
              <span className="text-slate-300">KYC Approved Percentage</span>
              <span className="text-2xl font-bold text-green-400">76%</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-slate-800 rounded-lg">
              <span className="text-slate-300">Average Transaction Value</span>
              <span className="text-2xl font-bold text-blue-400">₹42,500</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
