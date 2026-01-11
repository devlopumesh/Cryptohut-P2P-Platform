"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", href: "/user" },
  { name: "Marketplace", href: "/user/marketplace" },
  { name: "Liquidity", href: "/user/liquidity" },
  { name: "Trades", href: "/user/trades" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-64 bg-white h-screen p-6 fixed left-0 top-0 border-r">
      <h1 className="text-2xl font-bold mb-6">Crypto Hut</h1>
      <nav className="space-y-2">
        {menu.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={`block p-2 rounded-md ${path === m.href ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}
          >
            {m.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
