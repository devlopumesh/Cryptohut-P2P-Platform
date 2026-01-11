'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function TradePage() {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('');

  const calculateOutput = (input: string) => {
    const num = parseFloat(input);
    if (isNaN(num)) return '';
    return (num * 0.95).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8">Trade USDT</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Trading Panel */}
          <div className="lg:col-span-2 bg-slate-800 rounded-xl p-8 border border-slate-700">
            <div className="flex space-x-4 mb-6">
              <button 
                onClick={() => setTradeType('buy')}
                className={`flex-1 py-3 rounded-lg font-semibold transition ${
                  tradeType === 'buy' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-slate-700 text-gray-300'
                }`}
              >
                Buy USDT
              </button>
              <button 
                onClick={() => setTradeType('sell')}
                className={`flex-1 py-3 rounded-lg font-semibold transition ${
                  tradeType === 'sell' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-slate-700 text-gray-300'
                }`}
              >
                Sell USDT
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">
                  You {tradeType === 'buy' ? 'Pay' : 'Receive'}
                </label>
                <div className="bg-slate-700 rounded-lg p-4 flex items-center">
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-transparent text-white text-2xl flex-1 outline-none"
                  />
                  <div className="bg-slate-600 px-4 py-2 rounded-lg text-white font-semibold">
                    INRT
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="bg-slate-700 p-2 rounded-full">
                  <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  You {tradeType === 'buy' ? 'Receive' : 'Pay'}
                </label>
                <div className="bg-slate-700 rounded-lg p-4 flex items-center">
                  <input 
                    type="number" 
                    value={calculateOutput(amount)}
                    readOnly
                    placeholder="0.00"
                    className="bg-transparent text-white text-2xl flex-1 outline-none"
                  />
                  <div className="bg-slate-600 px-4 py-2 rounded-lg text-white font-semibold">
                    USDT
                  </div>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Exchange Rate</span>
                  <span className="text-white">1 USDT = 1.05 INRT</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Platform Fee</span>
                  <span className="text-white">0.5%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Estimated Time</span>
                  <span className="text-white">~2 minutes</span>
                </div>
              </div>

              <button 
                className={`w-full py-4 rounded-lg font-semibold text-white transition ${
                  tradeType === 'buy' 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {tradeType === 'buy' ? 'Buy USDT' : 'Sell USDT'}
              </button>
            </div>
          </div>

          {/* Market Info */}
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-4">Market Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-gray-400 text-sm mb-1">24h Volume</div>
                  <div className="text-white text-xl font-bold">$2.4M</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">USDT Price</div>
                  <div className="text-white text-xl font-bold">₹83.45</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">Liquidity Pool</div>
                  <div className="text-white text-xl font-bold">$8.9M</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-4">Recent Trades</h3>
              <div className="space-y-3">
                {[
                  { type: 'buy', amount: '1,250', time: '2m ago' },
                  { type: 'sell', amount: '850', time: '5m ago' },
                  { type: 'buy', amount: '2,100', time: '8m ago' }
                ].map((trade, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        trade.type === 'buy' ? 'bg-green-500' : 'bg-red-500'
                      }`}></div>
                      <span className="text-gray-300">{trade.amount} USDT</span>
                    </div>
                    <span className="text-gray-500 text-sm">{trade.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}