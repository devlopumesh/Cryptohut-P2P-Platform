// Escrow System (20-minute transaction lock)
"use client";

import { useState } from "react";

export interface EscrowTransaction {
  id: string;
  buyerId: string;
  merchantId: string;
  amount: number;
  inrtAmount: number;
  usdtAmount: number;
  status: "pending" | "blocked" | "completed" | "cancelled";
  createdAt: string;
  expiresAt: string;
  paymentProof?: string;
  timeRemaining: number;
}

interface EscrowSystemProps {
  userRole: "user" | "merchant";
  userId: string;
}

export default function EscrowSystem({ userRole, userId }: EscrowSystemProps) {
  const [transactions, setTransactions] = useState<EscrowTransaction[]>([
    {
      id: "ESC_001",
      buyerId: "user_123",
      merchantId: "merchant_001",
      amount: 50000,
      inrtAmount: 50000,
      usdtAmount: 599,
      status: "blocked",
      createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
      expiresAt: new Date(Date.now() + 15 * 60000).toISOString(),
      paymentProof: undefined,
      timeRemaining: 15,
    },
  ]);

  const [selectedTx, setSelectedTx] = useState<EscrowTransaction | null>(null);
  const [uploadedProof, setUploadedProof] = useState<string | null>(null);

  const handleBlockOffer = (merchantId: string, inrtAmount: number) => {
    const newTx: EscrowTransaction = {
      id: `ESC_${Date.now()}`,
      buyerId: userId,
      merchantId,
      amount: inrtAmount,
      inrtAmount,
      usdtAmount: Math.floor(inrtAmount / 83.5 * 0.999), // 0.1% fee deducted
      status: "blocked",
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 20 * 60000).toISOString(),
      timeRemaining: 20,
    };
    setTransactions([...transactions, newTx]);
    alert(`Offer blocked! You have 20 minutes to complete the transaction.`);
  };

  const handleUploadProof = (transactionId: string, proof: string) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === transactionId
          ? { ...tx, status: "pending", paymentProof: proof }
          : tx
      )
    );
    alert("Payment proof uploaded! Merchant will verify within 5 minutes.");
  };

  const handleMerchantConfirm = (transactionId: string) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === transactionId
          ? { ...tx, status: "completed" }
          : tx
      )
    );
    alert("Transaction completed! Funds transferred to buyer wallet.");
  };

  const handleCancelEscrow = (transactionId: string) => {
    setTransactions(
      transactions.map((tx) =>
        tx.id === transactionId
          ? { ...tx, status: "cancelled" }
          : tx
      )
    );
    alert("Escrow transaction cancelled. Funds returned.");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-400";
      case "blocked":
        return "bg-yellow-500/20 text-yellow-400";
      case "pending":
        return "bg-blue-500/20 text-blue-400";
      case "cancelled":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="space-y-8">
      {/* Active Escrow Transactions */}
      <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6">
          {userRole === "user" ? "My Escrow Transactions" : "Merchant Escrow Queue"}
        </h3>

        <div className="space-y-4">
          {transactions.length === 0 ? (
            <p className="text-slate-300">No active escrow transactions</p>
          ) : (
            transactions.map((tx) => (
              <div
                key={tx.id}
                className="bg-slate-800 rounded-lg p-6 border border-slate-600 hover:border-slate-500 transition"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Transaction Info */}
                  <div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-slate-400 text-sm mb-1">Transaction ID</p>
                        <p className="font-mono text-slate-200">{tx.id}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm mb-1">Status</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(tx.status)}`}>
                          {tx.status.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm mb-1">INRT Amount</p>
                        <p className="text-lg font-bold text-slate-200">{tx.inrtAmount.toLocaleString()} INRT</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm mb-1">USDT Receiving</p>
                        <p className="text-lg font-bold text-green-400">{tx.usdtAmount} USDT</p>
                      </div>
                    </div>

                    {/* Time Remaining */}
                    {tx.status !== "completed" && tx.status !== "cancelled" && (
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                        <p className="text-red-400 text-sm font-semibold">
                          ⏱️ Time Remaining: {tx.timeRemaining} minutes
                        </p>
                        <div className="w-full bg-red-900 rounded-full h-1 mt-2">
                          <div
                            className="bg-red-500 h-1 rounded-full transition-all"
                            style={{ width: `${(tx.timeRemaining / 20) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User Actions */}
                  <div className="flex flex-col justify-between">
                    {userRole === "user" && tx.status === "blocked" && !tx.paymentProof && (
                      <div className="space-y-3">
                        <p className="text-slate-300 text-sm">
                          1. Transfer {tx.inrtAmount} INRT to merchant wallet<br />
                          2. Take screenshot of transaction<br />
                          3. Upload proof below
                        </p>
                        <div>
                          <input
                            type="text"
                            placeholder="Paste transaction screenshot or proof URL"
                            onBlur={(e) => setUploadedProof(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-500 text-white rounded-lg mb-2 text-sm"
                          />
                          <button
                            onClick={() => handleUploadProof(tx.id, uploadedProof || "proof_uploaded")}
                            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition"
                          >
                            Upload Payment Proof
                          </button>
                        </div>
                      </div>
                    )}

                    {userRole === "merchant" && tx.status === "pending" && tx.paymentProof && (
                      <div className="space-y-3">
                        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                          <p className="text-green-400 text-sm font-semibold">✓ Payment proof received</p>
                        </div>
                        <button
                          onClick={() => handleMerchantConfirm(tx.id)}
                          className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
                        >
                          Confirm & Send USDT
                        </button>
                      </div>
                    )}

                    {(tx.status === "completed" || tx.status === "cancelled") && (
                      <div className="text-center">
                        <p className="text-slate-400 text-sm mb-2">
                          {tx.status === "completed"
                            ? "✓ Transaction completed successfully"
                            : "Transaction was cancelled"}
                        </p>
                        <button
                          onClick={() => handleCancelEscrow(tx.id)}
                          disabled
                          className="w-full px-4 py-2 bg-slate-600 text-slate-300 rounded-lg font-semibold cursor-not-allowed"
                        >
                          {tx.status === "completed" ? "Completed" : "Cancelled"}
                        </button>
                      </div>
                    )}

                    {tx.status === "blocked" && (
                      <button
                        onClick={() => handleCancelEscrow(tx.id)}
                        className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition text-sm"
                      >
                        Cancel Escrow
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Escrow Info */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
        <h4 className="text-white font-bold mb-3">How Escrow System Works (20 Minutes)</h4>
        <ol className="text-slate-300 text-sm space-y-2">
          <li>✓ <strong>User</strong> blocks the merchant offer and gets 20 minutes to complete</li>
          <li>✓ <strong>User</strong> sends INRT to merchant wallet via bank/UPI</li>
          <li>✓ <strong>User</strong> uploads transaction screenshot as proof</li>
          <li>✓ <strong>Merchant</strong> verifies proof and confirms order</li>
          <li>✓ <strong>Platform</strong> transfers USDT to user wallet (0.1% fee deducted)</li>
          <li>✓ <strong>Transaction</strong> completes successfully</li>
        </ol>
        <p className="text-yellow-400 text-xs mt-4">⚠️ If time expires, escrow is cancelled and both parties can retry</p>
      </div>
    </div>
  );
}
