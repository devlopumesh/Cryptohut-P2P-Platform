"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(auth.currentUser);
  }, []);

  return (
    <div className="space-y-10">

      {/* PROFILE HEADER */}
      <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow border">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>

        {user && (
          <div className="flex items-center gap-6 mt-6">
            <img
              src={user.photoURL}
              className="w-20 h-20 rounded-full border shadow"
            />

            <div>
              <p className="text-xl font-semibold">{user.displayName}</p>
              <p className="text-gray-600">{user.email}</p>
              <p className="mt-2 text-green-600 font-semibold">KYC: Pending</p>
            </div>
          </div>
        )}
      </div>

      {/* WALLETS */}
      <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow border">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Wallet</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 bg-gray-100 rounded-3xl shadow">
            <h3 className="font-semibold text-gray-700">USDT Wallet</h3>
            <p className="text-3xl font-bold mt-3">0.00 USDT</p>
          </div>

          <div className="p-6 bg-gray-100 rounded-3xl shadow">
            <h3 className="font-semibold text-gray-700">INRT Wallet</h3>
            <p className="text-3xl font-bold mt-3">₹0</p>
          </div>
        </div>
      </div>

      {/* PORTFOLIO */}
      <div className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow border">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Portfolio</h2>

        <div className="p-6 bg-gray-100 rounded-3xl shadow">
          <p className="text-xl font-semibold">Total Portfolio Value</p>
          <p className="text-4xl font-bold mt-3">₹0</p>
        </div>
      </div>

    </div>
  );
}
