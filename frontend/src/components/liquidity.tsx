"use client";
import { useState } from "react";
export default function Liquidity() {
  const [inrtAmount, setInrtAmount] = useState(1000);
  const rate = 83;
  const features = [
    { icon: "fas fa-lock", iconBg: "bg-green-100", iconColor: "text-green-600", title: "Escrow Protection", description: "Funds are held in smart contract escrow until both parties confirm." },
    { icon: "fas fa-bolt", iconBg: "bg-indigo-100", iconColor: "text-indigo-600", title: "Instant Settlement", description: "Get your INRT tokens instantly once payment is confirmed." },
    { icon: "fas fa-percentage", iconBg: "bg-purple-100", iconColor: "text-purple-600", title: "Best Rates", description: "Competitive rates with minimal fees directly from the pool." },
  ];
  return (
    <section id="liquidity" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="secure-badge inline-flex items-center space-x-2 rounded-full px-4 py-2 mb-6">
              <i className="fas fa-shield-alt text-green-700"></i>
              <span className="text-sm font-medium text-green-800">Escrow Protected</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Purchase INRT from <span className="text-green-600">Liquidity Pool</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Get INRT tokens directly from our secure liquidity pool. All transactions
              are protected by our smart contract escrow system, ensuring safe and
              instant settlements.
            </p>
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-10 h-10 ${feature.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <i className={`${feature.icon} ${feature.iconColor}`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Liquidity Purchase Card */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 border border-green-100 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Buy INRT</h3>
              <div className="flex items-center space-x-2 text-sm text-green-600 bg-green-100 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></span>
                <span className="font-medium">Pool Active</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 mb-4 border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 text-sm">Available Liquidity</span>
                <span className="text-green-600 font-semibold">1,250,000 INRT</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full"
                  style={{ width: "75%" }}
                ></div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-gray-500 text-sm mb-2 block">Amount to Purchase</label>
                <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-200">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    className="bg-transparent text-xl font-semibold w-full outline-none text-gray-800"
                    value={inrtAmount}
                    onChange={(e) => setInrtAmount(Number(e.target.value))}
                  />
                  <span className="text-indigo-600 font-medium ml-4">INRT</span>
                </div>
              </div>
              <div>
                <label className="text-gray-500 text-sm mb-2 block">You Pay</label>
                <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-200">
                  <span className="text-xl font-semibold text-gray-800">
                    ₹{(inrtAmount * rate).toLocaleString("en-IN")}
                  </span>
                  <span className="text-green-600 font-medium">INR</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm px-2">
                <span className="text-gray-500">Rate</span>
                <span className="text-gray-800 font-medium">1 INRT = ₹83.00</span>
              </div>
              <div className="flex items-center justify-between text-sm px-2">
                <span className="text-gray-500">Platform Fee</span>
                <span className="text-gray-800 font-medium">0.5%</span>
              </div>
              <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center space-x-2">
                <i className="fas fa-shopping-cart"></i>
                <span>Purchase INRT</span>
              </button>
              <p className="text-center text-gray-500 text-xs">
                <i className="fas fa-shield-alt mr-1"></i>
                Protected by Escrow Smart Contract
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
