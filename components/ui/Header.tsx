"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-cyber">
      <div className="container-tight">
        <nav className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-cyber rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Σ</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">SignalRank</span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-sm hover:text-cyber-300 transition">
              Dashboard
            </Link>
            <Link href="/leaderboard" className="text-sm hover:text-cyber-300 transition">
              Leaderboard
            </Link>
            <Link href="/docs" className="text-sm hover:text-cyber-300 transition">
              Docs
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="px-4 py-2 rounded text-sm border border-cyber hover:bg-cyber hover:bg-opacity-10 transition"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="px-4 py-2 rounded text-sm bg-gradient-cyber text-white hover:opacity-90 transition"
            >
              Sign Up
            </Link>
            <button
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-cyber border-opacity-20">
            <Link href="/dashboard" className="block py-2 text-sm hover:text-cyber-300">
              Dashboard
            </Link>
            <Link href="/leaderboard" className="block py-2 text-sm hover:text-cyber-300">
              Leaderboard
            </Link>
            <Link href="/docs" className="block py-2 text-sm hover:text-cyber-300">
              Docs
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}