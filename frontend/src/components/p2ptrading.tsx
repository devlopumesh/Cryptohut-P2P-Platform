"use client";
import { useState } from "react";
interface Trader {
  initials: string;
  name: string;
  rating: string;
  orders: string;
  gradient: string;
  price: string;
  available: string;
  limit: string;
  payments: { label: string; color: string }[];
}
export default function P2PTrading() {
  const [activeTab, setActiveTab] = useState<"buy" | "sell">("buy");
  const traders: Trader[] = [
    {
      initials: "JD",
      name: "JohnDoe",
      rating: "98.5%",
      orders: "1,234",
      gradient: "from-blue-400 to-cyan-400",
      price: "1.00 INRT",
      available: "5,000 USDT",
      limit: "100 - 5,000 USDT",
      payments: [
        { label: "Bank Transfer", color: "bg-blue-100 text-blue-600" },
        { label: "UPI", color: "bg-purple-100 text-purple-600" },
      ],
    },
    {
      initials: "SK",
      name: "SarahK",
      rating: "99.2%",
      orders: "2,567",
      gradient: "from-pink-400 to-red-400",
      price: "1.01 INRT",
      available: "12,500 USDT",
      limit: "500 - 10,000 USDT",
      payments: [{ label: "PayTM", color: "bg-green-100 text-green-600" }],
    },
    {
      initials: "MR",
      name: "MikeRoss",
      rating: "97.8%",
      orders: "890",
      gradient: "from-yellow-400 to-orange-400",
      price: "0.99 INRT",
      available: "8,200 USDT",
      limit: "200 - 8,000 USDT",
      payments: [
        { label: "Bank Transfer", color: "bg-blue-100 text-blue-600" },
        { label: "UPI", color: "bg-purple-100 text-purple-600" },
        { label: "PayTM", color: "bg-green-100 text-green-600" },
      ],
    },
  ];
  return (
    <section id="trade" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            P2P Trading Platform
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trade directly with other users. Our escrow system ensures safe and
            secure transactions for both buyers and sellers.
          </p>
        </div>
        <div className="bg-white rounded-2xl card-shadow border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setActiveTab("buy")}
                className={`px-5 py-2.5 rounded-xl font-medium ${
                  activeTab === "buy"
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                Buy USDT
              </button>
              <button
                onClick={() => setActiveTab("sell")}
                className={`px-5 py-2.5 rounded-xl font-medium ${
                  activeTab === "sell"
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                Sell USDT
              </button>
            </div>
            <div className="flex items-center space-x-4">
              <select className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-600 focus:outline-none focus:border-indigo-300">
                <option>All Payment Methods</option>
                <option>Bank Transfer</option>
                <option>UPI</option>
                <option>PayTM</option>
              </select>
              <input
                type="text"
                placeholder="Amount"
                className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 w-32 text-sm focus:outline-none focus:border-indigo-300"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr className="text-left text-gray-500 text-sm">
                  <th className="px-6 py-4 font-medium">Advertiser</th>
                  <th className="px-6 py-4 font-medium">Price</th>
                  <th className="px-6 py-4 font-medium">Available/Limit</th>
                  <th className="px-6 py-4 font-medium">Payment</th>
                  <th className="px-6 py-4 font-medium">Trade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {traders.map((trader, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 bg-gradient-to-br ${trader.gradient} rounded-full flex items-center justify-center font-bold text-white`}
                        >
                          {trader.initials}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{trader.name}</div>
                          <div className="text-sm text-gray-500">
                            {trader.rating} • {trader.orders} orders
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-green-600 font-semibold">{trader.price}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{trader.available}</div>
                      <div className="text-sm text-gray-500">{trader.limit}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {trader.payments.map((payment, idx) => (
                          <span
                            key={idx}
                            className={`px-2.5 py-1 ${payment.color} rounded-lg text-xs font-medium`}
                          >
                            {payment.label}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-xl font-medium transition-colors">
                        {activeTab === "buy" ? "Buy" : "Sell"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 text-center bg-gray-50">
            <button className="text-indigo-600 hover:text-indigo-700 font-medium">
              View All Offers <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}