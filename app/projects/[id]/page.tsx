'use client'

import React, { useState, useEffect } from 'react'
import { Project, AIAnalysis, Prediction } from '@/types'
import { AIAnalysisPanel } from '@/components/AIAnalysisPanel'
import { PredictionCard } from '@/components/PredictionCard'
import { RiskMeter } from '@/components/RiskMeter'
import { ExternalLink, Share2, Copy } from 'lucide-react'

interface ProjectDetailPageProps {
  params: {
    id: string
  }
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const [project, setProject] = useState<Project | null>(null)
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null)
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Simulate loading data
    const mockProject: Project = {
      id: params.id,
      creator_id: 'user1',
      title: 'NeuroDAO',
      description:
        'Decentralized AI model training and inference with token-weighted voting. Community-governed protocol for collaborative machine learning.',
      category: 'AI',
      logo_url: '',
      website_url: 'https://neurodao.io',
      github_url: 'https://github.com/neurodao',
      token_symbol: 'NEURO',
      ai_analysis_id: 'analysis1',
      risk_score: 42,
      market_viability_score: 78,
      tokenomics_score: 65,
      execution_risk_score: 71,
      prediction_count: 234,
      total_reputation_bet: 15000,
      status: 'ACTIVE',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const mockAnalysis: AIAnalysis = {
      id: 'analysis1',
      project_id: params.id,
      market_analyst_score: 78,
      market_analyst_confidence: 85,
      market_analyst_reasoning:
        'NeuroDAO addresses a significant market gap in decentralized AI infrastructure. Strong demand for collaborative ML platforms.',
      tokenomics_score: 65,
      tokenomics_confidence: 72,
      tokenomics_reasoning:
        'Token design includes governance and staking. Distribution could be optimized to reduce concentration risk.',
      execution_risk_score: 71,
      execution_risk_confidence: 68,
      execution_risk_reasoning:
        'Team has shipped before. Codebase is open. Execution timeline is realistic but ambitious.',
      aggregate_score: 71,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    const mockPredictions: Prediction[] = [
      {
        id: '1',
        project_id: params.id,
        user_id: 'user1',
        milestone: 'Will MVP launch in 60 days?',
        outcome: null,
        confidence: 78,
        reputation_stake: 500,
        resolution_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '2',
        project_id: params.id,
        user_id: 'user2',
        milestone: 'Will token reach $1M FDV?',
        outcome: null,
        confidence: 62,
        reputation_stake: 1000,
        resolution_date: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '3',
        project_id: params.id,
        user_id: 'user3',
        milestone: 'Will 1000 users join?',
        outcome: null,
        confidence: 85,
        reputation_stake: 800,
        resolution_date: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ]

    setProject(mockProject)
    setAnalysis(mockAnalysis)
    setPredictions(mockPredictions)
    setLoading(false)
  }, [params.id])

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-slate-700 rounded-lg w-2/3" />
            <div className="h-6 bg-slate-700 rounded-lg w-1/3" />
            <div className="h-40 bg-slate-700 rounded-lg" />
          </div>
        </div>
      </div>
    )
  }

  if (!project || !analysis) {
    return (
      <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Project not found</h1>
          <p className="text-slate-400">The project you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-white mb-3">{project.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/20 text-purple-300 text-sm font-semibold">
                {project.category}
              </span>
              {project.token_symbol && (
                <span className="px-3 py-1 rounded-full border border-neon-green/30 bg-neon-green/10 text-neon-green text-sm font-semibold">
                  ${project.token_symbol}
                </span>
              )}
              <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                project.status === 'ACTIVE' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-slate-500/20 text-slate-300 border border-slate-500/30'
              }`}>
                {project.status}
              </span>
            </div>
            <p className="text-lg text-slate-300 leading-relaxed">{project.description}</p>
          </div>

          {/* Share & Actions */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-neon-blue hover:border-neon-blue transition-all text-sm font-semibold flex items-center gap-2"
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
            <button className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-neon-pink hover:border-neon-pink transition-all text-sm font-semibold flex items-center gap-2">
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>

        {/* Links */}
        {(project.website_url || project.github_url) && (
          <div className="mb-8 flex flex-wrap gap-3">
            {project.website_url && (
              <a
                href={project.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-neon-blue hover:border-neon-blue transition-all text-sm font-semibold flex items-center gap-2"
              >
                Website
                <ExternalLink size={14} />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-neon-green hover:border-neon-green transition-all text-sm font-semibold flex items-center gap-2"
              >
                GitHub
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column: AI Analysis */}
          <div className="lg:col-span-2">
            <AIAnalysisPanel analysis={analysis} />
          </div>

          {/* Right Column: Risk Meter & Stats */}
          <div className="space-y-6">
            {/* Risk Meter */}
            <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex flex-col items-center">
              <RiskMeter score={project.risk_score} label="Overall Risk Score" size="lg" />
              <p className="text-xs text-slate-500 text-center mt-4">
                Lower score = Lower risk. Aggregate of market, tokenomics, and execution analysis.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Predictions</span>
                  <span className="text-sm font-semibold text-neon-blue">{project.prediction_count}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Rep Bet</span>
                  <span className="text-sm font-semibold text-neon-green">{project.total_reputation_bet}</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700 pt-3">
                  <span className="text-xs text-slate-400">Created</span>
                  <span className="text-xs text-slate-500">{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Predictions Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Active Predictions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {predictions.map((prediction) => (
              <PredictionCard key={prediction.id} prediction={prediction} />
            ))}
          </div>
        </div>

        {/* Discussion Section */}
        <div className="mt-12 rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
          <h2 className="text-xl font-bold text-white mb-4">Discussion</h2>
          <div className="text-center py-12">
            <p className="text-slate-400">Coming soon: Community discussion and comments</p>
          </div>
        </div>
      </div>
    </div>
  )
}