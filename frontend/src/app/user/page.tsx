"use client";

export default function UserDashboard() {
  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="p-8 rounded-3xl bg-white/70 backdrop-blur-xl shadow-lg border border-gray-200">
        <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2 text-lg">
          Manage your wallet, marketplace & liquidity.
        </p>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Wallet card */}
        <div className="p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition">
          <h2 className="text-gray-700 font-semibold">USDT Wallet</h2>
          <p className="text-4xl font-bold mt-3">0.00 USDT</p>
          <p className="text-sm text-gray-500 mt-2">Wallet powered by Tatum.io</p>
        </div>

        {/* INRT card */}
        <div className="p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition">
          <h2 className="text-gray-700 font-semibold">INRT Balance</h2>
          <p className="text-4xl font-bold mt-3">₹0</p>
          <p className="text-sm text-gray-500 mt-2">Liquidity Token Vault</p>
        </div>

        {/* Portfolio card */}
        <div className="p-6 bg-white/80 backdrop-blur-xl rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition">
          <h2 className="text-gray-700 font-semibold">Portfolio Value</h2>
          <p className="text-4xl font-bold mt-3">—</p>
          <p className="text-sm text-gray-500 mt-2">Combined Assets (USDT + INRT)</p>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <button className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl text-lg font-semibold hover:opacity-90 transition">
            Buy USDT
          </button>

          <button className="p-4 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800 rounded-2xl text-lg font-semibold hover:opacity-90 transition">
            Become Merchant to Sell
          </button>

          <button className="p-4 bg-gradient-to-r from-black to-gray-900 text-white rounded-2xl text-lg font-semibold hover:opacity-90 transition">
            Add Liquidity
          </button>

        </div>
      </div>

      {/* RECENT TRADES */}
      <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Trades</h2>
        <div className="p-4 bg-gray-100 rounded-xl text-gray-700">
          No trades yet.
        </div>
      </div>
    </div>
  );
}

