"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MerchantKYC() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: call backend API to submit KYC
    await new Promise((r) => setTimeout(r, 800));
    // After submit — show message and go back
    alert("KYC submitted. Employee will review.");
    setSubmitting(false);
    router.push("/user");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Merchant KYC</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl border shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full name</label>
          <input required name="name" className="mt-1 block w-full p-3 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Aadhaar Number</label>
          <input required name="aadhaar" className="mt-1 block w-full p-3 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">PAN Number</label>
          <input required name="pan" className="mt-1 block w-full p-3 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Bank account</label>
          <input required name="bank" className="mt-1 block w-full p-3 border rounded-lg" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Upload Aadhaar (image)</label>
          <input required type="file" accept="image/*" className="mt-1 block w-full" />
        </div>

        <div className="pt-4">
          <button disabled={submitting} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
            {submitting ? "Submitting…" : "Submit KYC"}
          </button>
        </div>
      </form>
    </div>
  );
}
