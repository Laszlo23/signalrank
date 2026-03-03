"use client";

import { Header } from "@/components/ui/Header";
import { useEffect, useState } from "react";
import { Settings, Copy, Award, TrendingUp } from "lucide-react";
import type { UserProfile } from "@/types";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock user profile
    const mockProfile: UserProfile = {
      id: "user-123",
      email: "user@example.com",
      username: "PredictionMaster",
      avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
      bio: "Crypto enthusiast and market analyst. Love early-stage startups.",
      reputation_score: 7850,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      prediction_accuracy: 82.5,
      total_predictions: 145,
      correct_predictions: 120,
      pro_tier: false,
    };
    setProfile(mockProfile);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </>
    );
  }

  if (!profile) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
          <p className="text-slate-400">Profile not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight max-w-3xl">
          {/* Profile Header */}
          <div className="glass glass-light border border-cyber p-8 rounded-lg mb-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-lg overflow-hidden">
                  <img
                    src={profile.avatar_url}
                    alt={profile.username}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{profile.username}</h1>
                  <p className="text-slate-400 mb-3">{profile.bio}</p>
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-slate-900 px-2 py-1 rounded text-cyan-400">
                      {profile.id}
                    </code>
                    <button className="p-1 hover:text-cyber-300 transition">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              </div>
              <button className="p-2 glass border border-cyber rounded-lg hover:border-cyber-300 transition">
                <Settings size={20} />
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-cyber border-opacity-20">
              <div>
                <p className="text-xs text-slate-400 mb-2">Reputation Score</p>
                <p className="text-2xl font-bold text-cyber-300">
                  {profile.reputation_score}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-2">Predictions</p>
                <p className="text-2xl font-bold text-cyan-400">
                  {profile.total_predictions}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-2">Accuracy</p>
                <p className="text-2xl font-bold text-green-400">
                  {profile.prediction_accuracy.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Tier Section */}
          <div className="glass glass-light border border-cyber p-8 rounded-lg mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold mb-2">Tier Status</h2>
                <p className="text-slate-400">
                  {profile.pro_tier ? "Pro Member" : "Free Tier"}
                </p>
              </div>
              {!profile.pro_tier && (
                <button className="px-6 py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition">
                  Upgrade to Pro
                </button>
              )}
            </div>
          </div>

          {/* Prediction History */}
          <div className="glass glass-light border border-cyber p-8 rounded-lg">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={20} className="text-cyber-300" />
              <h2 className="text-xl font-bold">Recent Predictions</h2>
            </div>

            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-slate-900 bg-opacity-30 rounded-lg border border-slate-700 border-opacity-30"
                >
                  <div>
                    <p className="font-semibold">MVP Launch Prediction</p>
                    <p className="text-xs text-slate-400">
                      on Project #{i} • 3 days ago
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400 flex items-center gap-1">
                      <Award size={16} />
                      +150 pts
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}