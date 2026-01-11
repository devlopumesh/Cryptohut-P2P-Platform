"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";

interface KYCSubmission {
  id: string;
  submissionId: string;
  userName: string;
  userId: string;
  kycType: "user" | "merchant";
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  documents: string[];
  assignedTo: string;
  reviewNotes: string;
}

export default function KYCPage() {
  const { user } = useAuthStore();
  const [submissions, setSubmissions] = useState<KYCSubmission[]>([
    {
      id: "kyc_001",
      submissionId: "KYC-USR-001",
      userName: "Vikram Desai",
      userId: "USR-003",
      kycType: "user",
      status: "pending",
      submittedDate: "2024-11-28",
      documents: ["ID Proof", "Address Proof", "Selfie"],
      assignedTo: "Unassigned",
      reviewNotes: "Awaiting document verification",
    },
    {
      id: "kyc_002",
      submissionId: "KYC-MRCH-002",
      userName: "Tech Store",
      userId: "MRCH-003",
      kycType: "merchant",
      status: "pending",
      submittedDate: "2024-11-25",
      documents: ["Business License", "Bank Account", "Tax ID"],
      assignedTo: "KYC-EMP-001",
      reviewNotes: "Bank details verification in progress",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedSubmission, setSelectedSubmission] = useState<KYCSubmission | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredSubmissions = submissions.filter(
    (s) => filterStatus === "all" || s.status === filterStatus
  );

  const updateStatus = (id: string, newStatus: string) => {
    setSubmissions(
      submissions.map((s) =>
        s.id === id ? { ...s, status: newStatus as any } : s
      )
    );
    if (selectedSubmission?.id === id) {
      setSelectedSubmission({ ...selectedSubmission, status: newStatus as any });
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

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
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
            <h1 className="text-3xl font-bold text-white">KYC Management</h1>
            <p className="text-slate-300 mt-1">Review and manage KYC submissions from users and merchants</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Total Submissions</p>
            <p className="text-3xl font-bold text-white">{submissions.length}</p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Pending Review</p>
            <p className="text-3xl font-bold text-yellow-400">
              {submissions.filter((s) => s.status === "pending").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Approved</p>
            <p className="text-3xl font-bold text-green-400">
              {submissions.filter((s) => s.status === "approved").length}
            </p>
          </div>
          <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <p className="text-slate-300 text-sm mb-2">Rejected</p>
            <p className="text-3xl font-bold text-red-400">
              {submissions.filter((s) => s.status === "rejected").length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-700 rounded-xl p-6 border border-slate-600 mb-8">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Submissions Table */}
        <div className="bg-slate-700 rounded-xl border border-slate-600 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 border-b border-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold text-white">Submission ID</th>
                  <th className="px-6 py-4 font-semibold text-white">Name</th>
                  <th className="px-6 py-4 font-semibold text-white">Type</th>
                  <th className="px-6 py-4 font-semibold text-white">Status</th>
                  <th className="px-6 py-4 font-semibold text-white">Submitted</th>
                  <th className="px-6 py-4 font-semibold text-white">Assigned To</th>
                  <th className="px-6 py-4 font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-600">
                {filteredSubmissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-slate-600 transition">
                    <td className="px-6 py-4 font-mono text-blue-300">{submission.submissionId}</td>
                    <td className="px-6 py-4 text-white font-medium">{submission.userName}</td>
                    <td className="px-6 py-4 text-slate-300 capitalize">{submission.kycType}</td>
                    <td className="px-6 py-4">
                      <select
                        value={submission.status}
                        onChange={(e) => updateStatus(submission.id, e.target.value)}
                        className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer border-none ${
                          statusColors[submission.status]
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{submission.submittedDate}</td>
                    <td className="px-6 py-4 text-slate-300">{submission.assignedTo}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedSubmission(submission);
                          setShowDetailsModal(true);
                        }}
                        className="text-blue-400 hover:text-blue-300 font-semibold"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl border border-slate-600 max-w-2xl w-full shadow-2xl">
            <div className="bg-slate-800 border-b border-slate-600 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">KYC Submission Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-300 text-sm">Submission ID</p>
                  <p className="text-white font-semibold">{selectedSubmission.submissionId}</p>
                </div>
                <div>
                  <p className="text-slate-300 text-sm">User Name</p>
                  <p className="text-white font-semibold">{selectedSubmission.userName}</p>
                </div>
                <div>
                  <p className="text-slate-300 text-sm">KYC Type</p>
                  <p className="text-white font-semibold capitalize">{selectedSubmission.kycType}</p>
                </div>
                <div>
                  <p className="text-slate-300 text-sm">Submitted Date</p>
                  <p className="text-white font-semibold">{selectedSubmission.submittedDate}</p>
                </div>
              </div>

              <div>
                <p className="text-slate-300 text-sm mb-2">Documents Provided</p>
                <div className="space-y-2">
                  {selectedSubmission.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center px-3 py-2 bg-slate-700 rounded">
                      <span className="text-green-400 mr-2">✓</span>
                      <span className="text-white">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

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
