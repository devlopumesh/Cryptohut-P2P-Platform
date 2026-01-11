// src/app/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50">
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">Crypto Hut</span>
          </Link>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <Link href="#liquidity" className="hover:text-blue-600 transition">Liquidity</Link>
            <Link href="#marketplace" className="hover:text-blue-600 transition">Marketplace</Link>
            <Link href="#trades" className="hover:text-blue-600 transition">Trades</Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-5 py-2.5 text-gray-700 hover:text-gray-900 font-medium transition">
              Sign In
            </Link>
            <Link href="/login" className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Trusted by 10,000+ Users
              </div>

              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Buy & Sell <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">USDT</span><br />
                Instantly in India
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Trade USDT at the best rates. Secure, fast, and hassle-free P2P crypto exchange powered by Tatum.io
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/login" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/40 transition-all transform hover:-translate-y-1">
                  Start Trading Now
                </Link>
                <Link href="#liquidity" className="px-8 py-4 bg-white text-gray-900 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition">
                  Learn More
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>100% Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Instant Transfer</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Best Rates</span>
                </div>
              </div>
            </div>

            {/* Right: Trading Card */}
            <div className="relative">
              {/* Floating Elements */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-8">
                {/* Tabs */}
                <div className="flex gap-2 mb-6 bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => setActiveTab("buy")}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      activeTab === "buy"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600"
                    }`}
                  >
                    Buy USDT
                  </button>
                  <button
                    onClick={() => setActiveTab("sell")}
                    className={`flex-1 py-3 rounded-lg font-semibold transition ${
                      activeTab === "sell"
                        ? "bg-white text-gray-900 shadow"
                        : "text-gray-600"
                    }`}
                  >
                    Sell USDT
                  </button>
                </div>

                {/* Input: Pay */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">You Pay</label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="10,000"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border">
                      <span className="text-sm font-bold text-gray-900">INR</span>
                    </div>
                  </div>
                </div>

                {/* Exchange Icon */}
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                    </svg>
                  </div>
                </div>

                {/* Input: Receive */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">You Receive</label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="119.76"
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border">
                      <span className="text-sm font-bold text-gray-900">USDT</span>
                    </div>
                  </div>
                </div>

                {/* Rate Info */}
                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Exchange Rate</span>
                    <span className="text-sm font-bold text-gray-900">1 USDT = ₹83.50</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">Transaction Fee</span>
                    <span className="text-sm font-bold text-green-600">0.5%</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link href="/login" className="block w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition">
                  {activeTab === "buy" ? "Buy USDT Now" : "Sell USDT Now"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">$50M+</div>
              <div className="text-blue-100">Trading Volume</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">10K+</div>
              <div className="text-blue-100">Active Users</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* LIQUIDITY SECTION */}
      <section id="liquidity" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Liquidity Pools</h2>
            <p className="text-xl text-gray-600">Earn passive income by providing liquidity to our pools</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: "USDT Pool",
                apy: "12.5%",
                tvl: "$2,450,000",
                liquidity: "1,234,567 USDT",
                yourStake: "₹50,000",
                dailyRewards: "₹15.32",
                icon: "💰",
                status: "Active",
                unstakeFee: "0.5%"
              },
              {
                name: "INRT Pool",
                apy: "18.5%",
                tvl: "$5,120,000",
                liquidity: "412,543 INRT",
                yourStake: "₹100,000",
                dailyRewards: "₹50.68",
                icon: "💎",
                status: "Active",
                unstakeFee: "1%"
              },
              {
                name: "Multi-Asset Pool",
                apy: "15.0%",
                tvl: "$3,890,000",
                liquidity: "Mixed Assets",
                yourStake: "₹75,000",
                dailyRewards: "₹30.82",
                icon: "🌍",
                status: "Active",
                unstakeFee: "0.75%"
              },
              {
                name: "ETH-USDT",
                apy: "14.2%",
                tvl: "$1,560,000",
                liquidity: "450 ETH",
                yourStake: "₹0",
                dailyRewards: "₹0",
                icon: "⚡",
                status: "Active",
                unstakeFee: "1%"
              },
              {
                name: "BTC-USDT",
                apy: "16.8%",
                tvl: "$4,210,000",
                liquidity: "12.5 BTC",
                yourStake: "₹0",
                dailyRewards: "₹0",
                icon: "₿",
                status: "Active",
                unstakeFee: "1.5%"
              },
              {
                name: "INRT-USDT",
                apy: "22.0%",
                tvl: "$2,890,000",
                liquidity: "890,234 LP",
                yourStake: "₹25,000",
                dailyRewards: "₹15.14",
                icon: "🔗",
                status: "Active",
                unstakeFee: "2%"
              }
            ].map((pool, idx) => (
              <div key={idx} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100 hover:shadow-xl transition">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-3xl mb-2">{pool.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900">{pool.name}</h3>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                    {pool.status}
                  </span>
                </div>

                {/* APY Highlight */}
                <div className="mb-4 pb-4 border-b border-blue-200">
                  <div className="text-3xl font-bold text-green-600 mb-1">{pool.apy} APY</div>
                  <div className="text-sm text-gray-600">Annual Percentage Yield</div>
                </div>

                {/* Pool Info */}
                <div className="space-y-3 mb-6 text-sm">
                  <div>
                    <span className="text-gray-600">Total Liquidity (TVL)</span>
                    <div className="font-semibold text-gray-900">{pool.tvl}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Pool Assets</span>
                    <div className="font-semibold text-gray-900">{pool.liquidity}</div>
                  </div>
                  <div className="bg-white bg-opacity-60 rounded-lg p-3">
                    <div className="text-gray-600 text-xs mb-1">Your Daily Rewards</div>
                    <div className="text-lg font-bold text-blue-600">{pool.dailyRewards}</div>
                  </div>
                </div>

                {/* Your Stake */}
                <div className="mb-6 p-3 bg-white rounded-lg border border-blue-200">
                  <div className="text-xs text-gray-600 mb-1">Your Stake</div>
                  <div className="text-lg font-bold text-gray-900">{pool.yourStake}</div>
                  <div className="text-xs text-gray-500 mt-1">Unstake Fee: {pool.unstakeFee}</div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Link href="/user/liquidity" className="flex-1 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-center text-sm hover:shadow-lg transition">
                    {pool.yourStake === "₹0" ? "Add Liquidity" : "Manage"}
                  </Link>
                  <Link href="/user/liquidity" className="flex-1 py-2 bg-white border border-blue-300 text-blue-600 rounded-lg font-semibold text-center text-sm hover:bg-blue-50 transition">
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/user/liquidity" className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition">
              View All Pools
            </Link>
          </div>
        </div>
      </section>

      {/* MARKETPLACE SECTION */}
      <section id="marketplace" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">P2P Marketplace</h2>
            <p className="text-xl text-gray-600">Trade directly with verified merchants at the best rates</p>
          </div>

          {/* Marketplace Listings */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                merchantName: "TrustTrade Pro",
                rating: "4.9/5",
                trades: "2,345",
                price: "₹83.50",
                minAmount: "₹5,000",
                maxAmount: "₹500,000",
                paymentMethod: "UPI, Bank Transfer",
                badge: "Verified",
                status: "Online"
              },
              {
                merchantName: "CryptoDeals",
                rating: "4.8/5",
                trades: "1,892",
                price: "₹83.45",
                minAmount: "₹1,000",
                maxAmount: "₹250,000",
                paymentMethod: "UPI",
                badge: "Pro Seller",
                status: "Online"
              },
              {
                merchantName: "FastExchange",
                rating: "4.7/5",
                trades: "1,567",
                price: "₹83.60",
                minAmount: "₹2,000",
                maxAmount: "₹300,000",
                paymentMethod: "Bank Transfer",
                badge: "Verified",
                status: "Online"
              },
              {
                merchantName: "SecureTrader",
                rating: "4.9/5",
                trades: "3,104",
                price: "₹83.40",
                minAmount: "₹10,000",
                maxAmount: "₹1,000,000",
                paymentMethod: "UPI, Bank, NEFT",
                badge: "Elite",
                status: "Online"
              },
              {
                merchantName: "QuickCash",
                rating: "4.6/5",
                trades: "987",
                price: "₹83.55",
                minAmount: "₹5,000",
                maxAmount: "₹200,000",
                paymentMethod: "UPI",
                badge: "Verified",
                status: "Online"
              },
              {
                merchantName: "BitBridge India",
                rating: "4.8/5",
                trades: "2,456",
                price: "₹83.50",
                minAmount: "₹3,000",
                maxAmount: "₹500,000",
                paymentMethod: "UPI, Bank Transfer",
                badge: "Pro Seller",
                status: "Offline"
              }
            ].map((merchant, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl hover:border-blue-300 transition">
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{merchant.merchantName}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-yellow-500">★ {merchant.rating}</span>
                      <span className="text-sm text-gray-500">({merchant.trades} trades)</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    merchant.status === "Online" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {merchant.status}
                  </span>
                </div>

                {/* Badge */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg">
                    {merchant.badge}
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{merchant.price}</div>
                  <div className="text-sm text-gray-600">per USDT</div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6 text-sm">
                  <div>
                    <span className="text-gray-600">Min Amount:</span>
                    <span className="font-semibold text-gray-900 ml-2">{merchant.minAmount}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Max Amount:</span>
                    <span className="font-semibold text-gray-900 ml-2">{merchant.maxAmount}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Payment:</span>
                    <span className="font-semibold text-gray-900 ml-2">{merchant.paymentMethod}</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link href="/user/marketplace" className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-center hover:shadow-lg transition">
                  Trade Now
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/user/marketplace" className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition">
              View All Merchants
            </Link>
          </div>
        </div>
      </section>

      {/* TRADES SECTION */}
      <section id="trades" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Your Trades</h2>
            <p className="text-xl text-gray-600">Track and manage all your trading activity</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Recent Buys</h3>
              <div className="space-y-4">
                {[
                  { date: "Today", amount: "₹50,000", usdt: "599 USDT", status: "Completed" },
                  { date: "Yesterday", amount: "₹25,000", usdt: "299 USDT", status: "Completed" },
                  { date: "2 days ago", amount: "₹100,000", usdt: "1,198 USDT", status: "Completed" },
                ].map((trade, idx) => (
                  <div key={idx} className="flex justify-between items-center p-4 bg-white rounded-lg">
                    <div>
                      <div className="font-semibold text-gray-900">{trade.amount}</div>
                      <div className="text-sm text-gray-500">{trade.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">{trade.usdt}</div>
                      <div className="text-sm text-green-500">{trade.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Trading Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between p-4 bg-white rounded-lg">
                  <span className="text-gray-700">Total Volume</span>
                  <span className="font-bold text-gray-900">$12,500</span>
                </div>
                <div className="flex justify-between p-4 bg-white rounded-lg">
                  <span className="text-gray-700">Avg Rate</span>
                  <span className="font-bold text-gray-900">₹83.45/USDT</span>
                </div>
                <div className="flex justify-between p-4 bg-white rounded-lg">
                  <span className="text-gray-700">Total Fees Paid</span>
                  <span className="font-bold text-gray-900">₹312.50</span>
                </div>
                <div className="flex justify-between p-4 bg-white rounded-lg">
                  <span className="text-gray-700">Member Since</span>
                  <span className="font-bold text-gray-900">90 days</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/user/trades" className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition">
              View All Trades
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Start Trading?</h2>
          <p className="text-xl text-blue-100 mb-10">Join thousands of satisfied traders on India's most trusted crypto platform</p>
          <Link href="/login" className="inline-block px-10 py-5 bg-white text-blue-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-white/20 transition transform hover:-translate-y-1">
            Create Free Account
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Crypto Hut</span>
              </div>
              <p className="text-gray-400 mb-4">India's most trusted P2P crypto exchange platform.</p>
              <p className="text-sm text-gray-500">Powered by Tatum.io</p>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-white cursor-pointer transition">Buy USDT</div>
                <div className="hover:text-white cursor-pointer transition">Sell USDT</div>
                <div className="hover:text-white cursor-pointer transition">Liquidity Pool</div>
                <div className="hover:text-white cursor-pointer transition">Wallet</div>
              </div>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-white cursor-pointer transition">About Us</div>
                <div className="hover:text-white cursor-pointer transition">Careers</div>
                <div className="hover:text-white cursor-pointer transition">Blog</div>
                <div className="hover:text-white cursor-pointer transition">Contact</div>
              </div>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-white cursor-pointer transition">Terms of Service</div>
                <div className="hover:text-white cursor-pointer transition">Privacy Policy</div>
                <div className="hover:text-white cursor-pointer transition">KYC Policy</div>
                <div className="hover:text-white cursor-pointer transition">Compliance</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Crypto Hut. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}