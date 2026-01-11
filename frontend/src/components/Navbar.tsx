"use client";
import { useState } from "react";
import Link from "next/link";
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuItems = [
    { href: "#", label: "Home", active: true },
    { href: "#trade", label: "Trade" },
    { href: "#liquidity", label: "Liquidity" },
    { href: "#merchant", label: "Merchant" },
    { href: "#wallet", label: "Wallet" },
  ];
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="fas fa-home text-white text-lg"></i>
            </div>
            <span className="text-xl font-bold text-gray-800">
              Crypto <span className="gradient-text">Hut</span>
            </span>
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`font-medium hover:text-indigo-600 transition-colors ${
                  item.active ? "text-gray-800" : "text-gray-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
              Login
            </button>
            <button className="btn-primary text-white px-5 py-2.5 rounded-xl font-medium">
              Sign Up
            </button>
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-gray-600 hover:text-indigo-600"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-50 md:hidden transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-bold gradient-text">Menu</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-600 hover:text-indigo-600"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
          </div>
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg py-3 border-b border-gray-100 ${
                  item.active ? "text-gray-800 font-medium" : "text-gray-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <button className="w-full py-3 border-2 border-gray-200 rounded-xl font-medium">
                Login
              </button>
              <button className="w-full py-3 btn-primary text-white rounded-xl font-medium">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
