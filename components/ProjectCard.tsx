'use client'

import React from 'react'
import Link from 'next/link'
import { Project } from '@/types'
import { RiskMeter } from './RiskMeter'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const categoryColors = {
    AI: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    DEFI: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    NFT: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    INFRASTRUCTURE: 'bg-green-500/20 text-green-300 border-green-500/30',
    SOCIAL: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    OTHER: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  }

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group relative rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 hover:border-neon-blue hover:shadow-lg hover:shadow-neon-blue/20 transition-all duration-300 cursor-pointer">
        {/* Background glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent rounded-lg" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white group-hover:text-neon-blue transition-colors">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[project.category as keyof typeof categoryColors]}`}>
                  {project.category}
                </span>
                {project.token_symbol && (
                  <span className="text-xs px-2 py-1 rounded-full border border-neon-green/30 bg-neon-green/10 text-neon-green">
                    ${project.token_symbol}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <RiskMeter score={project.risk_score} size="sm" />
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 py-4 border-t border-slate-700">
            <div>
              <p className="text-xs text-slate-500 mb-1">Predictions</p>
              <p className="text-lg font-semibold text-neon-blue">{project.prediction_count}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Total Bet</p>
              <p className="text-lg font-semibold text-neon-green">{project.total_reputation_bet}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Status</p>
              <p className="text-xs font-semibold text-yellow-400 uppercase">{project.status}</p>
            </div>
          </div>

          {/* AI Scores */}
          <div className="grid grid-cols-3 gap-2 text-xs pt-3 border-t border-slate-700/50">
            <div>
              <p className="text-slate-500 mb-1">Market</p>
              <p className="text-neon-blue font-semibold">{project.market_viability_score}</p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Tokenomics</p>
              <p className="text-neon-green font-semibold">{project.tokenomics_score}</p>
            </div>
            <div>
              <p className="text-slate-500 mb-1">Execution</p>
              <p className="text-neon-purple font-semibold">{project.execution_risk_score}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}