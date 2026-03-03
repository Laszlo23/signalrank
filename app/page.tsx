"use client";

import { Header } from "@/components/ui/Header";
import Link from "next/link";
import { ArrowRight, Brain, TrendingUp, Users, Lock, Zap } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-gradient-dark min-h-screen">
        {/* Hero Section */}
        <section className="pt-20 pb-32 px-4">
          <div className="container-tight text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-cyber bg-opacity-10 border border-cyber border-opacity-30 rounded-full">
              <span className="text-cyber-300 text-sm font-semibold">
                AI-Powered Reputation Layer
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transparent AI for{" "}
              <span className="gradient-text">Web3 Builders</span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Launch your startup idea publicly. Get analyzed by AI agents. Let the
              community predict your execution. Build reputation that matters.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/auth/signup"
                className="px-8 py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                Launch Your Idea <ArrowRight size={18} />
              </Link>
              <Link
                href="/dashboard"
                className="px-8 py-3 border border-cyber text-cyber-300 rounded-lg font-semibold hover:bg-cyber hover:bg-opacity-10 transition"
              >
                Explore Projects
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16">
              <div className="glass p-4 rounded-lg">
                <p className="text-2xl font-bold text-cyber-300">1000+</p>
                <p className="text-sm text-slate-400">Ideas Submitted</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <p className="text-2xl font-bold text-cyan-400">50K+</p>
                <p className="text-sm text-slate-400">Predictions Made</p>
              </div>
              <div className="glass p-4 rounded-lg">
                <p className="text-2xl font-bold text-emerald-400">85%</p>
                <p className="text-sm text-slate-400">Avg Confidence</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-transparent via-slate-900 via-opacity-10 to-transparent">
          <div className="container-tight">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              How SignalRank Works
            </h2>

            <div className="grid-responsive">
              {/* Feature 1 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">AI Analysis</h3>
                <p className="text-slate-400 text-sm">
                  Three specialized agents analyze market viability, tokenomics, and
                  execution risk in real-time.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">Prediction Markets</h3>
                <p className="text-slate-400 text-sm">
                  Community members stake on milestones. Get rewards for accurate predictions
                  and build your reputation.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">Community Consensus</h3>
                <p className="text-slate-400 text-sm">
                  Aggregate crowd wisdom. Leaderboard ranks top forecasters by accuracy
                  and reputation.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <Lock className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">On-Chain Reputation</h3>
                <p className="text-slate-400 text-sm">
                  Your reputation score is transparent and verifiable. Connect your wallet
                  to build trust.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">Real-Time Insights</h3>
                <p className="text-slate-400 text-sm">
                  Watch market probability adjust. See AI reasoning updated as new data flows
                  in.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="glass p-8 rounded-lg border border-cyber border-opacity-20 hover:border-opacity-50 transition">
                <div className="w-12 h-12 bg-cyber bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-cyber-300" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-3">Pro Features</h3>
                <p className="text-slate-400 text-sm">
                  Unlimited predictions, deeper AI analysis, custom alerts, and exclusive
                  researcher tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container-tight">
            <div className="glass glass-light p-12 rounded-lg border border-cyber text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Signal Your Vision?</h2>
              <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                Join Web3 builders who are winning through transparency and community
                consensus.
              </p>
              <Link
                href="/auth/signup"
                className="inline-block px-8 py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition"
              >
                Launch Your Project Today
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-cyber border-opacity-20 py-8 px-4 mt-20">
          <div className="container-tight text-center text-slate-500 text-sm">
            <p>
              SignalRank © 2024. Built for Web3 builders by builders.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}