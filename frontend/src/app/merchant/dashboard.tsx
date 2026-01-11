// Merchant Dashboard
"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/stores/authstore";

export default function MerchantDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user || user.role !== "merchant") {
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Merchant Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome, {user.name}! • Verified Merchant</p>
            </div>
            <Link href="/" className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Wallet Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* INRT Wallet */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-amber-100 mb-2">INRT Available</p>
                <h2 className="text-5xl font-bold">{user.wallet.inrtBalance.toLocaleString()}</h2>
              </div>
              <div className="text-4xl">💎</div>
            </div>
            <p className="text-sm text-amber-100 mb-4">1 INRT = ₹1 INR</p>
            <div className="flex gap-3">
              <Link href="/merchant/liquidity" className="px-4 py-2 bg-white text-amber-600 rounded-lg font-semibold hover:bg-amber-50 transition flex-1 text-center">
                Create Offer
              </Link>
              <button className="px-4 py-2 bg-amber-700 text-white rounded-lg font-semibold hover:bg-amber-800 transition flex-1">
                Withdraw
              </button>
            </div>
          </div>

          {/* USDT Wallet */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-green-100 mb-2">USDT Received</p>
                <h2 className="text-5xl font-bold">${user.wallet.usdtBalance.toLocaleString()}</h2>
              </div>
              <div className="text-4xl">💵</div>
            </div>
            <p className="text-sm text-green-100 mb-4">From completed transactions</p>
            <div className="flex gap-3">
              <Link href="/merchant/marketplace" className="px-4 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition flex-1 text-center">
                List Offer
              </Link>
              <button className="px-4 py-2 bg-green-700 text-white rounded-lg font-semibold hover:bg-green-800 transition flex-1">
                Withdraw
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Offers", value: "12" },
            { label: "Completed Trades", value: "245" },
            { label: "Merchant Rating", value: "4.9/5" },
            { label: "Response Time", value: "2 min" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 border border-gray-200 shadow-md text-center">
              <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          {[
            { id: "overview", label: "Overview" },
            { id: "liquidity", label: "Liquidity Offers" },
            { id: "marketplace", label: "Marketplace Offers" },
            { id: "escrow", label: "Escrow Transactions" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold transition border-b-2 ${
                activeTab === tab.id
                  ? "border-amber-600 text-amber-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && <OverviewTab user={user} />}
          {activeTab === "liquidity" && <LiquidityTab />}
          {activeTab === "marketplace" && <MarketplaceTab />}
          {activeTab === "escrow" && <EscrowTab />}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ user }: any) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Merchant Profile</h3>
        <div className="space-y-4">
          <div>
            <p className="text-gray-600 text-sm">Merchant Name</p>
            <p className="text-gray-900 font-semibold">{user.name}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Email</p>
            <p className="text-gray-900 font-semibold">{user.email}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Status</p>
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              Verified & Active
            </span>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Joined</p>
            <p className="text-gray-900 font-semibold">{new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
        <div className="space-y-3">
          <Link href="/merchant/liquidity" className="block px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition text-center">
            Create Liquidity Offer
          </Link>
          <Link href="/merchant/marketplace" className="block px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition text-center">
            Create Marketplace Offer
          </Link>
          <Link href="/merchant/profile" className="block px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition text-center">
            Manage Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

function LiquidityTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Your Liquidity Offers</h3>
      <p className="text-gray-600 mb-4">Sell INRT (₹1 = 1 INRT) to users through escrow system.</p>
      <Link href="/merchant/liquidity" className="text-blue-600 hover:underline font-semibold">
        Manage liquidity offers →
      </Link>
    </div>
  );
}

function MarketplaceTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Your Marketplace Offers</h3>
      <p className="text-gray-600 mb-4">Sell USDT to users who send INRT via escrow system.</p>
      <Link href="/merchant/marketplace" className="text-blue-600 hover:underline font-semibold">
        Manage marketplace offers →
      </Link>
    </div>
  );
}

function EscrowTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Escrow Transactions (20 min)</h3>
      <p className="text-gray-600 mb-4">Users block your offer and have 20 minutes to complete the transaction. View pending transactions and confirmations.</p>
      <Link href="/merchant/escrow" className="text-blue-600 hover:underline font-semibold">
        View escrow transactions →
      </Link>
    </div>
  );
}
