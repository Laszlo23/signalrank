'use client'

import React from 'react'
import { AIAnalysis } from '@/types'
import { RiskMeter } from './RiskMeter'

interface AIAnalysisPanelProps {
  analysis: AIAnalysis
  loading?: boolean
}

export function AIAnalysisPanel({ analysis, loading = false }: AIAnalysisPanelProps) {
  if (loading) {
    return (
      <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 animate-pulse">
        <div className="h-8 bg-slate-700 rounded-lg mb-4 w-1/3" />
        <div className="h-40 bg-slate-700 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Aggregate Score */}
      <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">AI Analysis Summary</h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex justify-center">
            <RiskMeter score={analysis.aggregate_score} label="Overall Score" size="lg" />
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Market Viability</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-blue to-blue-500 rounded-full transition-all"
                    style={{ width: `${analysis.market_analyst_score}%` }}
                  />
                </div>
                <span className="text-neon-blue font-semibold text-sm w-8">{analysis.market_analyst_score}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Tokenomics Design</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-green to-green-500 rounded-full transition-all"
                    style={{ width: `${analysis.tokenomics_score}%` }}
                  />
                </div>
                <span className="text-neon-green font-semibold text-sm w-8">{analysis.tokenomics_score}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Execution Risk (100=Low)</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-purple to-purple-500 rounded-full transition-all"
                    style={{ width: `${analysis.execution_risk_score}%` }}
                  />
                </div>
                <span className="text-neon-purple font-semibold text-sm w-8">{analysis.execution_risk_score}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Reasoning */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Market Analyst */}
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-4 hover:border-neon-blue hover:shadow-lg hover:shadow-neon-blue/20 transition-all">
          <h4 className="text-sm font-semibold text-neon-blue mb-2">Market Analyst Agent</h4>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Score</span>
              <span className="font-semibold text-neon-blue">{analysis.market_analyst_score}/100</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Confidence</span>
              <span className="font-semibold text-yellow-400">{analysis.market_analyst_confidence}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{analysis.market_analyst_reasoning}</p>
        </div>

        {/* Tokenomics Agent */}
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-4 hover:border-neon-green hover:shadow-lg hover:shadow-neon-green/20 transition-all">
          <h4 className="text-sm font-semibold text-neon-green mb-2">Tokenomics Agent</h4>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Score</span>
              <span className="font-semibold text-neon-green">{analysis.tokenomics_score}/100</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Confidence</span>
              <span className="font-semibold text-yellow-400">{analysis.tokenomics_confidence}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{analysis.tokenomics_reasoning}</p>
        </div>

        {/* Execution Risk Agent */}
        <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-4 hover:border-neon-purple hover:shadow-lg hover:shadow-neon-purple/20 transition-all">
          <h4 className="text-sm font-semibold text-neon-purple mb-2">Execution Risk Agent</h4>
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Score</span>
              <span className="font-semibold text-neon-purple">{analysis.execution_risk_score}/100</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Confidence</span>
              <span className="font-semibold text-yellow-400">{analysis.execution_risk_confidence}%</span>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{analysis.execution_risk_reasoning}</p>
        </div>
      </div>
    </div>
  )
}