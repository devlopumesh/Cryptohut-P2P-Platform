"use client";
import { useState } from "react";
export default function Hero() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const [payAmount, setPayAmount] = useState(1000);
  return (
    <section className="hero-gradient min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-200/20 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white border border-indigo-100 rounded-full px-4 py-2 mb-6 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></span>
              <span className="text-sm text-gray-600 font-medium">
                Secure P2P Trading Platform
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-gray-900">
              Trade, Earn & Grow with{" "}
              <span className="gradient-text">Crypto Hut</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-xl leading-relaxed">
              A secure and powerful platform to trade USDT, manage INRT
              liquidity, track portfolio, and perform real-time crypto
              transactions with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="btn-primary text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2">
                <span>Start Trading</span>
                <i className="fas fa-arrow-right"></i>
              </button>
              <button className="btn-secondary px-8 py-4 rounded-xl font-semibold text-lg text-gray-700 flex items-center justify-center space-x-2">
                <i className="fas fa-play-circle text-indigo-600"></i>
                <span>Watch Demo</span>
              </button>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-400 border-2 border-white shadow-md"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-white shadow-md"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 border-2 border-white shadow-md"></div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 border-2 border-white shadow-md"></div>
              </div>
              <div>
                <p className="text-gray-900 font-semibold">50,000+ Traders</p>
                <p className="text-gray-500 text-sm">Trust our platform</p>
              </div>
            </div>
          </div>
          {/* Trading Card */}
          <div className="float-animation">
            <div className="bg-white rounded-3xl p-6 max-w-md mx-auto card-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-semibold text-gray-800">
                  Quick Trade
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setActiveTab("buy")}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium ${
                      activeTab === "buy"
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setActiveTab("sell")}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium ${
                      activeTab === "sell"
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    Sell
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <label className="text-gray-500 text-sm">You Pay</label>
                  <div className="flex items-center justify-between mt-2">
                    <input
                      type="number"
                      placeholder="0.00"
                      className="bg-transparent text-2xl font-semibold w-full outline-none text-gray-800"
                      value={payAmount}
                      onChange={(e) => setPayAmount(Number(e.target.value))}
                    />
                    <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                      <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                        IN
                      </div>
                      <span className="font-medium text-gray-700">INRT</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                    <i className="fas fa-exchange-alt text-indigo-600"></i>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <label className="text-gray-500 text-sm">You Receive</label>
                  <div className="flex items-center justify-between mt-2">
                    <input
                      type="number"
                      placeholder="0.00"
                      className="bg-transparent text-2xl font-semibold w-full outline-none text-gray-800"
                      value={payAmount}
                      readOnly
                    />
                    <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                      <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                        ₮
                      </div>
                      <span className="font-medium text-gray-700">USDT</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 px-2">
                  <span>Exchange Rate</span>
                  <span className="text-gray-800 font-medium">
                    1 INRT = 1 USDT
                  </span>
                </div>
                <button className="w-full btn-primary text-white py-4 rounded-xl font-semibold text-lg">
                  Connect Wallet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
