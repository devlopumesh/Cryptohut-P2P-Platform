"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

interface Transaction {
  id: string;
  transactionId: string;
  type: "user-to-merchant" | "user-to-user" | "merchant-settlement" | "refund";
  fromUser: string;
  toUser: string;
  amount: number;
  currency: "INRT" | "USDT";
  status: "completed" | "pending" | "failed" | "disputed";
  timestamp: string;
  description: string;
  fee: number;
  approvedBy?: string;
  userRole?: string;
  merchantRole?: string;
}

export default function TransactionsPage() {
  const { user } = useAuthStore();
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "txn_001",
      transactionId: "TXN-2024-12-001",
      type: "user-to-merchant",
      fromUser: "USR-001 (Arjun Singh)",
      toUser: "MRCH-001 (Raj Electronics)",
      amount: 50000,
      currency: "INRT",
      status: "completed",
      timestamp: "2024-12-01 15:30:45",
      description: "Electronics Purchase",
      fee: 500,
      approvedBy: "KYC-EMP-001",
      userRole: "User",
      merchantRole: "Merchant",
    },
    {
      id: "txn_002",
      transactionId: "TXN-2024-12-002",
      type: "user-to-user",
      fromUser: "USR-002 (Sneha Verma)",
      toUser: "USR-001 (Arjun Singh)",
      amount: 25000,
      currency: "INRT",
      status: "completed",
      timestamp: "2024-12-01 14:15:20",
      description: "Peer Transfer",
      fee: 100,
      approvedBy: "System",
      userRole: "User",
      merchantRole: "User",
    },
    {
      id: "txn_003",
      transactionId: "TXN-2024-12-003",
      type: "merchant-settlement",
      fromUser: "MRCH-002 (Fashion Hub)",
      toUser: "Merchant Wallet",
      amount: 100000,
      currency: "INRT",
      status: "pending",
      timestamp: "2024-12-01 13:45:10",
      description: "Daily Settlement",
      fee: 1000,
      approvedBy: "KYC-EMP-002",
      userRole: "Merchant",
      merchantRole: "Settlement",
    },
    {
      id: "txn_004",
      transactionId: "TXN-2024-12-004",
      type: "refund",
      fromUser: "MRCH-001 (Raj Electronics)",
      toUser: "USR-003 (Vikram Desai)",
      amount: 15000,
      currency: "INRT",
      status: "disputed",
      timestamp: "2024-12-01 12:30:05",
      description: "Refund - Defective Product",
      fee: 0,
      approvedBy: "Pending Review",
      userRole: "Merchant",
      merchantRole: "User",
    },
    {
      id: "txn_005",
      transactionId: "TXN-2024-12-005",
      type: "user-to-merchant",
      fromUser: "USR-004 (Priya Nair)",
      toUser: "MRCH-002 (Fashion Hub)",
      amount: 75000,
      currency: "INRT",
      status: "completed",
      timestamp: "2024-12-01 11:20:30",
      description: "Fashion Purchase",
      fee: 750,
      approvedBy: "KYC-EMP-001",
      userRole: "User",
      merchantRole: "Merchant",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCurrency, setFilterCurrency] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredTransactions = transactions.filter((txn) => {
    const matchSearch =
      txn.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.fromUser.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.toUser.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchType = filterType === "all" || txn.type === filterType;
    const matchStatus = filterStatus === "all" || txn.status === filterStatus;
    const matchCurrency = filterCurrency === "all" || txn.currency === filterCurrency;

    return matchSearch && matchType && matchStatus && matchCurrency;
  });

  const updateTransactionStatus = (id: string, newStatus: string) => {
    setTransactions(
      transactions.map((txn) =>
        txn.id === id ? { ...txn, status: newStatus as any } : txn
      )
    );
    if (selectedTxn?.id === id) {
      setSelectedTxn({ ...selectedTxn, status: newStatus as any });
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Unauthorized</h1>
          <Link href="/" className="text-blue-400 hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const totalVolume = filteredTransactions.reduce((sum, txn) => sum + txn.amount, 0);
  const totalFees = filteredTransactions.reduce((sum, txn) => sum + txn.fee, 0);
  const completedCount = filteredTransactions.filter((txn) => txn.status === "completed").length;

  const statusColors: Record<string, string> = {
    completed: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    failed: "bg-red-100 text-red-800",
    disputed: "bg-orange-100 text-orange-800",
  };

  const typeLabels: Record<string, string> = {
    "user-to-merchant": "User → Merchant",
    "user-to-user": "User → User",
    "merchant-settlement": "Merchant Settlement",
    refund: "Refund",
  };

  const typeColors: Record<string, string> = {
    "user-to-merchant": "bg-blue-500/20 text-blue-300",
    "user-to-user": "bg-purple-500/20 text-purple-300",
    "merchant-settlement": "bg-green-500/20 text-green-300",
    refund: "bg-red-500/20 text-red-300",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pb-12">
      {/* Header */}
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div>
            <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">Transaction History</h1>
            <p className="text-slate-300 mt-1">Monitor all transactions between users, merchants, and employees</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Transactions</p>
            <p className="text-3xl font-bold text-white">{filteredTransactions.length}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-400">{completedCount}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Volume</p>
            <p className="text-3xl font-bold text-blue-400">
              ₹{(totalVolume / 100000).toFixed(1)}L
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Fees Collected</p>
            <p className="text-3xl font-bold text-yellow-400">
              ₹{(totalFees / 1000).toFixed(1)}K
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-700 rounded-xl p-6 border border-slate-600 mb-8">
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Search by Transaction ID, users, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 col-span-3"
            />
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="user-to-merchant">User → Merchant</option>
              <option value="user-to-user">User → User</option>
              <option value="merchant-settlement">Merchant Settlement</option>
              <option value="refund">Refund</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="disputed">Disputed</option>
            </select>
            <select
              value={filterCurrency}
              onChange={(e) => setFilterCurrency(e.target.value)}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Currencies</option>
              <option value="INRT">INRT</option>
              <option value="USDT">USDT</option>
            </select>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              Export Report
            </button>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold text-white">Transaction ID</th>
                  <th className="px-6 py-4 font-semibold text-white">Type</th>
                  <th className="px-6 py-4 font-semibold text-white">From</th>
                  <th className="px-6 py-4 font-semibold text-white">To</th>
                  <th className="px-6 py-4 font-semibold text-white">Amount</th>
                  <th className="px-6 py-4 font-semibold text-white">Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Timestamp</th>
                  <th className="px-6 py-4 font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-600 transition">
                    <td className="px-6 py-4 font-mono text-blue-300">{txn.transactionId}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${typeColors[txn.type]}`}>
                        {typeLabels[txn.type]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300 text-xs">{txn.fromUser}</td>
                    <td className="px-6 py-4 text-slate-300 text-xs">{txn.toUser}</td>
                    <td className="px-6 py-4 text-white font-semibold">
                      {txn.amount.toLocaleString()} {txn.currency}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={txn.status}
                        onChange={(e) => updateTransactionStatus(txn.id, e.target.value)}
                        className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                          statusColors[txn.status]
                        }`}
                      >
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        <option value="disputed">Disputed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-slate-300 text-xs">{txn.timestamp}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedTxn(txn);
                          setShowDetailsModal(true);
                        }}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-300 text-lg">No transactions found matching your filters</p>
          </div>
        )}
      </div>

      {/* Transaction Details Modal */}
      {showDetailsModal && selectedTxn && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-600 max-w-2xl w-full shadow-2xl">
            <div className="bg-slate-800 border-b border-slate-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Transaction Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-96 overflow-y-auto">
              {/* Basic Info */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Transaction Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-300 text-sm">Transaction ID</p>
                    <p className="text-white font-mono font-semibold text-lg">
                      {selectedTxn.transactionId}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Type</p>
                    <p className="text-white font-semibold">
                      {typeLabels[selectedTxn.type]}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Timestamp</p>
                    <p className="text-white">{selectedTxn.timestamp}</p>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm">Description</p>
                    <p className="text-white">{selectedTxn.description}</p>
                  </div>
                </div>
              </div>

              {/* Parties */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Transaction Parties</h3>
                <div className="space-y-3">
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">From</p>
                    <p className="text-white font-semibold">{selectedTxn.fromUser}</p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">To</p>
                    <p className="text-white font-semibold">{selectedTxn.toUser}</p>
                  </div>
                </div>
              </div>

              {/* Amount Details */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Amount Details</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Amount</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {selectedTxn.amount.toLocaleString()} {selectedTxn.currency}
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Fee</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      ₹{selectedTxn.fee.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <p className="text-slate-300 text-sm mb-1">Net Amount</p>
                    <p className="text-2xl font-bold text-green-400">
                      ₹{(selectedTxn.amount - selectedTxn.fee).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status & Approval */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Status & Approval</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                    <span className="text-slate-300">Transaction Status</span>
                    <select
                      value={selectedTxn.status}
                      onChange={(e) => {
                        updateTransactionStatus(selectedTxn.id, e.target.value);
                        setSelectedTxn({
                          ...selectedTxn,
                          status: e.target.value as any,
                        });
                      }}
                      className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                        statusColors[selectedTxn.status]
                      }`}
                    >
                      <option value="completed">Completed</option>
                      <option value="pending">Pending</option>
                      <option value="failed">Failed</option>
                      <option value="disputed">Disputed</option>
                    </select>
                  </div>
                  <div className="p-3 bg-slate-700 rounded-lg">
                    <p className="text-slate-300 text-sm mb-1">Approved By</p>
                    <p className="text-white font-semibold">{selectedTxn.approvedBy}</p>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowDetailsModal(false)}
                className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
