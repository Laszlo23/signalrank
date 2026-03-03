"use client";

import { Header } from "@/components/ui/Header";
import { useEffect, useState } from "react";
import { Trophy, TrendingUp, Award } from "lucide-react";
import type { LeaderboardEntry } from "@/types";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<"all_time" | "month" | "week">(
    "all_time"
  );

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        // Mock data for now
        const mockData: LeaderboardEntry[] = [
          {
            rank: 1,
            user: {
              id: "1",
              email: "top@example.com",
              username: "CryptoOracle",
              avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
              reputation_score: 9850,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            prediction_accuracy: 87.5,
            total_predictions: 250,
            reputation_score: 9850,
          },
          {
            rank: 2,
            user: {
              id: "2",
              email: "second@example.com",
              username: "BlockchainViper",
              avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
              reputation_score: 8920,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            prediction_accuracy: 84.2,
            total_predictions: 190,
            reputation_score: 8920,
          },
          {
            rank: 3,
            user: {
              id: "3",
              email: "third@example.com",
              username: "DeFiChampion",
              avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
              reputation_score: 8450,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            prediction_accuracy: 81.3,
            total_predictions: 165,
            reputation_score: 8450,
          },
        ];
        setEntries(mockData);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [timeframe]);

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy size={20} className="text-yellow-400" />;
      case 2:
        return <Trophy size={20} className="text-gray-400" />;
      case 3:
        return <Trophy size={20} className="text-orange-400" />;
      default:
        return <Award size={20} className="text-cyber-300" />;
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight max-w-3xl">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Trophy size={32} className="text-yellow-400" />
              <h1 className="text-4xl font-bold">Leaderboard</h1>
            </div>
            <p className="text-slate-400">
              Top forecasters ranked by prediction accuracy and reputation
            </p>
          </div>

          {/* Timeframe Filter */}
          <div className="flex gap-3 mb-8">
            {(["all_time", "month", "week"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  timeframe === tf
                    ? "bg-gradient-cyber text-white"
                    : "glass border border-cyber border-opacity-20 hover:border-opacity-50"
                }`}
              >
                {tf === "all_time"
                  ? "All Time"
                  : tf === "month"
                  ? "This Month"
                  : "This Week"}
              </button>
            ))}
          </div>

          {/* Leaderboard Table */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Loading leaderboard...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {entries.map((entry) => (
                <div
                  key={entry.rank}
                  className="glass glass-light border border-cyber p-6 rounded-lg flex items-center justify-between hover:border-cyber-300 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12">
                      {getMedalIcon(entry.rank)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">
                        {entry.user.username}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {entry.total_predictions} predictions
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center gap-6 text-right">
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Accuracy</p>
                      <p className="font-bold flex items-center gap-1">
                        <TrendingUp size={16} className="text-green-400" />
                        {entry.prediction_accuracy.toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Reputation</p>
                      <p className="font-bold text-cyber-300">
                        {entry.reputation_score}
                      </p>
                    </div>
                  </div>

                  <div className="sm:hidden text-right">
                    <p className="font-bold text-cyan-400">
                      #{entry.rank}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 glass glass-light border border-cyber p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-3">Join the Leaderboard</h2>
            <p className="text-slate-400 mb-6">
              Start making predictions and climb the ranks
            </p>
            <button className="px-6 py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition">
              Get Started
            </button>
          </div>
        </div>
      </main>
    </>
  );
}