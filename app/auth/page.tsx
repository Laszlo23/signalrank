'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogIn } from 'lucide-react'

export default function AuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: mode,
          email,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Authentication failed')
        return
      }

      // Store user session
      localStorage.setItem('user', JSON.stringify(data.user))
      if (data.session) {
        localStorage.setItem('session', JSON.stringify(data.session))
      }

      router.push('/projects')
    } catch (err) {
      setError('Network error. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple mb-4">
            <LogIn className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">SignalRank</h1>
          <p className="text-slate-400 text-sm mt-2">AI-powered reputation for Web3 builders</p>
        </div>

        {/* Auth Form */}
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-slate-700">
            <button
              onClick={() => setMode('signin')}
              className={`flex-1 pb-3 text-sm font-semibold transition-all border-b-2 ${
                mode === 'signin'
                  ? 'border-neon-blue text-neon-blue'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 pb-3 text-sm font-semibold transition-all border-b-2 ${
                mode === 'signup'
                  ? 'border-neon-blue text-neon-blue'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all text-sm"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all text-sm"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-sm hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 disabled:opacity-50 mt-6"
            >
              {loading ? (mode === 'signin' ? 'Signing In...' : 'Creating Account...') : mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-slate-800 text-slate-500">Or continue with wallet</span>
            </div>
          </div>

          {/* Wallet Auth */}
          <button
            type="button"
            onClick={() => alert('Wallet authentication coming soon')}
            className="w-full py-2 px-4 rounded-lg border border-slate-700 text-slate-300 hover:text-neon-blue hover:border-neon-blue transition-all text-sm font-semibold flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6S6.7 2.4 12 2.4s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z" />
            </svg>
            Connect Wallet
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 mt-6">
          By signing in, you agree to our{' '}
          <a href="#" className="text-neon-blue hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-neon-blue hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  )
}