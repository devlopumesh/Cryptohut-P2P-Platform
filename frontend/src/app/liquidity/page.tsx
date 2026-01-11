'use client';

import { useState } from 'react';

export default function LiquidityPage() {
  const [amount, setAmount] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-4">INRT Liquidity Pool</h1>
        <p className="text-gray-400 mb-8">Add liquidity and earn rewards on your holdings</p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-gray-400 mb-2">Total Pool Value</div>
            <div className="text-3xl font-bold text-white mb-4">$8,945,230</div>
            <div className="text-green-500">+12.5% this week</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <div className="text-gray-400 mb-2">Your Pool Share</div>
            <div className="text-3xl font-bold text-white mb-4">0.00%</div>
            <div className="text-gray-500">Add liquidity to earn</div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-6">Add Liquidity</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">INRT Amount</label>
              <div className="bg-slate-700 rounded-lg p-4 flex items-center">
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent text-white text-xl flex-1 outline-none"
                />
                <button className="text-blue-400 font-semibold">MAX</button>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-400">APY</span>
                <span className="text-green-400 font-semibold">18.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Est. Daily Rewards</span>
                <span className="text-white">~0.05 INRT</span>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition">
              Add Liquidity
            </button>
          </div>
        </div>

        <div className="mt-8 bg-slate-800 rounded-xl p-8 border border-slate-700">
          <h2 className="text-2xl font-bold text-white mb-6">Your Positions</h2>
          <div className="text-center text-gray-400 py-8">
            No active positions. Add liquidity to start earning rewards.
          </div>
        </div>
      </div>
    </div>
  );
}