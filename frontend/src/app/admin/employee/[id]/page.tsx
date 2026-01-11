// Admin Employee Detail Page
"use client";

import Link from "next/link";

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      <header className="bg-slate-800 shadow-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">Employee Details</h1>
              <p className="text-slate-300 mt-1">ID: {params.id}</p>
            </div>
            <Link href="/admin/employees" className="px-6 py-2 text-slate-300 hover:text-white font-medium">
              ← Back
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-slate-700 rounded-xl p-8 border border-slate-600 shadow-lg">
          <p className="text-slate-300">Employee detail page for ID: {params.id}</p>
        </div>
      </div>
    </div>
  );
}
