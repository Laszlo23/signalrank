"use client";

import { Header } from "@/components/ui/Header";
import { RiskScore } from "@/components/cards/RiskScore";
import { useEffect, useState } from "react";
import { Heart, MessageCircle, Share2, TrendingUp } from "lucide-react";
import type { ProjectDetail, Prediction } from "@/types";

export default function ProjectPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [predictionType, setPredictionType] = useState<"yes" | "no">("yes");
  const [confidence, setConfidence] = useState(50);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/projects/${params.id}`);
        const data = await res.json();
        setProject(data.project);
        setPredictions(data.predictions || []);
      } catch (error) {
        console.error("Error fetching project:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [params.id]);

  const handlePrediction = async () => {
    try {
      const res = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_id: params.id,
          market_id: project?.id,
          milestone_type: "mvp_launch",
          prediction_type: predictionType,
          confidence,
        }),
      });

      if (res.ok) {
        const newPrediction = await res.json();
        setPredictions([...predictions, newPrediction]);
      }
    } catch (error) {
      console.error("Error creating prediction:", error);
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
          <p className="text-slate-400">Loading project...</p>
        </div>
      </>
    );
  }

  if (!project) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
          <p className="text-slate-400">Project not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight">
          {/* Project Header */}
          <div className="mb-12">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  {project.title}
                </h1>
                <p className="text-slate-400">
                  by {project.creator?.username}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 glass rounded-lg hover:border-cyber transition">
                  <Heart size={20} />
                </button>
                <button className="p-2 glass rounded-lg hover:border-cyber transition">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <p className="text-lg text-slate-300 mb-6 max-w-2xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-cyber bg-opacity-20 border border-cyber rounded text-sm">
                {project.stage}
              </span>
              <span className="px-3 py-1 bg-slate-700 bg-opacity-30 border border-slate-600 rounded text-sm">
                {project.category}
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* AI Analysis Panel */}
            <div className="md:col-span-2">
              <div className="glass glass-light border border-cyber p-8 rounded-lg mb-8">
                <h2 className="text-2xl font-bold mb-8">AI Analysis</h2>

                <div className="grid md:grid-cols-3 gap-6">
                  {/* Market Analyst */}
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <RiskScore
                        score={project.ai_analysis?.market_analyst?.score || 0}
                        confidence={
                          project.ai_analysis?.market_analyst?.confidence || 0
                        }
                        size="md"
                      />
                    </div>
                    <h3 className="font-semibold mb-2">Market Analyst</h3>
                    <p className="text-sm text-slate-400 mb-3">
                      {project.ai_analysis?.market_analyst?.reasoning}
                    </p>
                  </div>

                  {/* Tokenomics Analyst */}
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <RiskScore
                        score={project.ai_analysis?.tokenomics_analyst?.score || 0}
                        confidence={
                          project.ai_analysis?.tokenomics_analyst?.confidence || 0
                        }
                        size="md"
                      />
                    </div>
                    <h3 className="font-semibold mb-2">Tokenomics</h3>
                    <p className="text-sm text-slate-400 mb-3">
                      {project.ai_analysis?.tokenomics_analyst?.reasoning}
                    </p>
                  </div>

                  {/* Execution Risk */}
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <RiskScore
                        score={project.ai_analysis?.execution_risk_analyst?.score || 0}
                        confidence={
                          project.ai_analysis?.execution_risk_analyst?.confidence || 0
                        }
                        size="md"
                      />
                    </div>
                    <h3 className="font-semibold mb-2">Execution</h3>
                    <p className="text-sm text-slate-400 mb-3">
                      {project.ai_analysis?.execution_risk_analyst?.reasoning}
                    </p>
                  </div>
                </div>
              </div>

              {/* Discussion Section */}
              <div className="glass glass-light border border-cyber p-8 rounded-lg">
                <div className="flex items-center gap-2 mb-6">
                  <MessageCircle size={20} className="text-cyber-300" />
                  <h2 className="text-2xl font-bold">Discussion</h2>
                </div>

                <div className="space-y-4">
                  <textarea
                    placeholder="Share your thoughts..."
                    className="w-full p-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 text-white placeholder-slate-500"
                    rows={3}
                  />
                  <button className="px-6 py-2 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition">
                    Post Comment
                  </button>
                </div>
              </div>
            </div>

            {/* Prediction Panel */}
            <div>
              <div className="glass glass-light border border-cyber p-8 rounded-lg sticky top-20">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp size={20} className="text-cyber-300" />
                  <h2 className="text-xl font-bold">Make Prediction</h2>
                </div>

                <div className="space-y-6">
                  {/* Aggregate Score */}
                  <div>
                    <p className="text-sm text-slate-400 mb-3">
                      Aggregate Risk Score
                    </p>
                    <div className="flex justify-center">
                      <RiskScore
                        score={project.ai_analysis?.aggregate_score || 0}
                        confidence={project.ai_analysis?.aggregate_confidence || 0}
                        size="lg"
                      />
                    </div>
                  </div>

                  {/* Prediction Type */}
                  <div>
                    <p className="text-sm text-slate-400 mb-3">Prediction Type</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setPredictionType("yes")}
                        className={`flex-1 py-2 rounded font-semibold transition ${
                          predictionType === "yes"
                            ? "bg-cyber text-white"
                            : "glass border border-cyber hover:border-cyber-300"
                        }`}
                      >
                        Will Launch
                      </button>
                      <button
                        onClick={() => setPredictionType("no")}
                        className={`flex-1 py-2 rounded font-semibold transition ${
                          predictionType === "no"
                            ? "bg-red-500 text-white"
                            : "glass border border-cyber hover:border-cyber-300"
                        }`}
                      >
                        Won't Launch
                      </button>
                    </div>
                  </div>

                  {/* Confidence Slider */}
                  <div>
                    <p className="text-sm text-slate-400 mb-3">
                      Confidence: {confidence}%
                    </p>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={confidence}
                      onChange={(e) => setConfidence(parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handlePrediction}
                    className="w-full py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition"
                  >
                    Submit Prediction
                  </button>

                  {/* Predictions Count */}
                  <div className="pt-4 border-t border-cyber border-opacity-20 text-center">
                    <p className="text-sm text-slate-400 mb-1">
                      {predictions.length} predictions made
                    </p>
                    <div className="flex justify-center gap-2 text-xs text-slate-500">
                      <span>
                        Yes:{" "}
                        {Math.round(
                          (predictions.filter((p) => p.prediction_type === "yes")
                            .length /
                            predictions.length) *
                            100
                        ) || 0}
                        %
                      </span>
                      <span>
                        No:{" "}
                        {Math.round(
                          (predictions.filter((p) => p.prediction_type === "no")
                            .length /
                            predictions.length) *
                            100
                        ) || 0}
                        %
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}