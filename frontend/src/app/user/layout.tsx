"use client";

import Navbar from "@/components/Navbar";
import { ReactNode } from "react";

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#eef2ff] via-white to-[#f0f9ff]">
      <Navbar />
      <main className="pt-28 px-6 max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
