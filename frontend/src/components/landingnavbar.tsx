"use client";

import Link from "next/link";

export default function LandingNavbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-[200px] h-auto" />
        </Link>

        {/* NAVIGATION TABS */}
        <div className="hidden md:flex items-center gap-10 font-medium text-gray-700">
          <Link href="/liquidity" className="hover:text-blue-600">Liquidity</Link>
          <Link href="/marketplace" className="hover:text-black">Marketplace</Link>
          <Link href="/trades" className="hover:text-blue-600">Trades</Link>
        </div>

        {/* AUTH BUTTONS */}
        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-5 py-2 border border-gray-300 rounded-xl hover:bg-gray-100"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
