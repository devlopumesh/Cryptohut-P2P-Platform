// User Dashboard
"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/stores/authstore";

export default function UserDashboard() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Please login to continue</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
              <p className="text-gray-600 mt-1">User Dashboard • Role: {user.role}</p>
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
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-blue-100 mb-2">INRT Wallet Balance</p>
                <h2 className="text-5xl font-bold">{user.wallet.inrtBalance.toLocaleString()}</h2>
              </div>
              <div className="text-4xl">💎</div>
            </div>
            <p className="text-sm text-blue-100 mb-4">1 INRT = ₹1 INR</p>
            <div className="flex gap-3">
              <Link href="/user/liquidity" className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition flex-1 text-center">
                Buy INRT
              </Link>
              <button className="px-4 py-2 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition flex-1">
                Withdraw
              </button>
            </div>
          </div>

          {/* USDT Wallet */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-green-100 mb-2">USDT Wallet Balance</p>
                <h2 className="text-5xl font-bold">${user.wallet.usdtBalance.toLocaleString()}</h2>
              </div>
              <div className="text-4xl">💵</div>
            </div>
            <p className="text-sm text-green-100 mb-4">Platform Fee: 0.1% per transaction</p>
            <div className="flex gap-3">
              <Link href="/user/marketplace" className="px-4 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition flex-1 text-center">
                Buy USDT
              </Link>
              <button className="px-4 py-2 bg-green-700 text-white rounded-lg font-semibold hover:bg-green-800 transition flex-1">
                Withdraw ($1 Fee)
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          {[
            { id: "overview", label: "Overview" },
            { id: "liquidity", label: "Liquidity Pools" },
            { id: "marketplace", label: "Marketplace" },
            { id: "trades", label: "Trades" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold transition border-b-2 ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && (
            <OverviewTab user={user} />
          )}
          {activeTab === "liquidity" && (
            <LiquidityTab />
          )}
          {activeTab === "marketplace" && (
            <MarketplaceTab />
          )}
          {activeTab === "trades" && (
            <TradesTab />
          )}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ user }: any) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Account Information</h3>
        <div className="space-y-4">
          <div>
            <p className="text-gray-600 text-sm">Email</p>
            <p className="text-gray-900 font-semibold">{user.email}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Full Name</p>
            <p className="text-gray-900 font-semibold">{user.name}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">KYC Status</p>
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              {user.kycStatus.charAt(0).toUpperCase() + user.kycStatus.slice(1)}
            </span>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Member Since</p>
            <p className="text-gray-900 font-semibold">{new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
        <div className="space-y-3">
          <Link href="/user/liquidity" className="block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-center">
            Explore Liquidity Pools
          </Link>
          <Link href="/user/marketplace" className="block px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition text-center">
            Browse Marketplace
          </Link>
          <Link href="/user/profile" className="block px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition text-center">
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

function LiquidityTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">My Liquidity Pools</h3>
      <Link href="/user/liquidity" className="text-blue-600 hover:underline font-semibold">
        View all liquidity pools and earn rewards →
      </Link>
    </div>
  );
}

function MarketplaceTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Marketplace Offers</h3>
      <p className="text-gray-600 mb-4">Browse verified merchants and buy USDT with INRT via our Escrow system (20 minutes).</p>
      <Link href="/user/marketplace" className="text-blue-600 hover:underline font-semibold">
        Browse marketplace offers →
      </Link>
    </div>
  );
}

function TradesTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Trades</h3>
      <p className="text-gray-600 mb-4">Your transaction history and trade records.</p>
      <Link href="/user/trades" className="text-blue-600 hover:underline font-semibold">
        View all trades →
      </Link>
    </div>
  );
}
