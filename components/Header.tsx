'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export function Header() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-700 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-900/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
            <span className="text-white font-bold text-lg">SR</span>
          </div>
          <span className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors hidden sm:inline">
            SignalRank
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/projects" className="text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Projects
          </Link>
          <Link href="/leaderboard" className="text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Leaderboard
          </Link>
          <Link href="/docs" className="text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Docs
          </Link>
        </div>

        {/* Auth & Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/submit')}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 hidden sm:block"
          >
            Submit Project
          </button>
          <Link
            href="/auth"
            className="px-4 py-2 rounded-lg border border-neon-blue text-neon-blue text-sm font-semibold hover:bg-neon-blue/10 transition-all duration-300"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg border border-slate-700 text-slate-300 hover:text-neon-blue hover:border-neon-blue transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-700 bg-slate-900 p-4 space-y-3">
          <Link href="/projects" className="block text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Projects
          </Link>
          <Link href="/leaderboard" className="block text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Leaderboard
          </Link>
          <Link href="/submit" className="block text-slate-300 hover:text-neon-blue transition-colors text-sm">
            Submit Project
          </Link>
        </div>
      )}
    </header>
  )
}