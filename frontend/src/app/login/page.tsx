// Login Page with Role Selection
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authstore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"user" | "merchant" | "admin" | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      alert("Please select a role");
      return;
    }

    await login(email, password, selectedRole);

    // Redirect based on role
    setTimeout(() => {
      if (selectedRole === "user") {
        router.push("/user/dashboard");
      } else if (selectedRole === "merchant") {
        router.push("/merchant/dashboard");
      } else if (selectedRole === "admin") {
        router.push("/admin/dashboard");
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-extrabold text-white mb-2">Crypto Hut</h1>
            <p className="text-blue-100">Secure P2P Crypto Exchange Platform</p>
          </div>

          {/* Role Selection */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Select Your Role</h2>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { id: "user", label: "User", icon: "👤" },
                { id: "merchant", label: "Merchant", icon: "🏪" },
                { id: "admin", label: "Admin", icon: "⚙️" },
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id as any)}
                  className={`p-4 rounded-xl font-semibold transition ${
                    selectedRole === role.id
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <div className="text-2xl mb-2">{role.icon}</div>
                  <div className="text-sm">{role.label}</div>
                </button>
              ))}
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !selectedRole}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center mb-4">Demo Credentials</p>
              <div className="space-y-2 text-xs text-gray-600 bg-gray-50 rounded-lg p-3">
                <div><strong>User:</strong> user@example.com</div>
                <div><strong>Merchant:</strong> merchant@example.com</div>
                <div><strong>Admin:</strong> admin@example.com</div>
                <div><strong>Password:</strong> demo123</div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="text-center">
            <p className="text-white mb-4">Don't have an account?</p>
            <Link href="/register" className="text-white font-semibold hover:underline">
              Sign up here
            </Link>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <Link href="/" className="text-blue-100 hover:text-white font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
