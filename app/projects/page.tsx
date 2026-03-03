'use client'

import React, { useState, useEffect } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { Project } from '@/types'
import { Search, Filter } from 'lucide-react'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL')
  const [sortBy, setSortBy] = useState<'newest' | 'trending' | 'highest_risk'>('newest')

  const categories = ['ALL', 'AI', 'DEFI', 'NFT', 'INFRASTRUCTURE', 'SOCIAL', 'OTHER']

  useEffect(() => {
    // Simulate loading projects
    const mockProjects: Project[] = [
      {
        id: '1',
        creator_id: 'user1',
        title: 'NeuroDAO',
        description: 'Decentralized AI model training and inference with token-weighted voting.',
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
      },
      {
        id: '2',
        creator_id: 'user2',
        title: 'FluidSwap',
        description: 'Multi-chain liquidity aggregator with AI-powered routing for DeFi.',
        category: 'DEFI',
        logo_url: '',
        website_url: 'https://fluidswap.io',
        github_url: 'https://github.com/fluidswap',
        token_symbol: 'FLUID',
        ai_analysis_id: 'analysis2',
        risk_score: 38,
        market_viability_score: 82,
        tokenomics_score: 74,
        execution_risk_score: 68,
        prediction_count: 456,
        total_reputation_bet: 28000,
        status: 'ACTIVE',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '3',
        creator_id: 'user3',
        title: 'SynthNFT',
        description: 'Dynamic NFTs that evolve based on on-chain and off-chain data feeds.',
        category: 'NFT',
        logo_url: '',
        website_url: 'https://synthnft.io',
        github_url: 'https://github.com/synthnft',
        token_symbol: 'SYNTH',
        ai_analysis_id: 'analysis3',
        risk_score: 58,
        market_viability_score: 62,
        tokenomics_score: 55,
        execution_risk_score: 48,
        prediction_count: 178,
        total_reputation_bet: 8500,
        status: 'ACTIVE',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ]

    setProjects(mockProjects)
    setFilteredProjects(mockProjects)
    setLoading(false)
  }, [])

  useEffect(() => {
    let filtered = projects

    if (selectedCategory !== 'ALL') {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (sortBy === 'trending') {
      filtered = filtered.sort((a, b) => b.prediction_count - a.prediction_count)
    } else if (sortBy === 'highest_risk') {
      filtered = filtered.sort((a, b) => b.risk_score - a.risk_score)
    } else {
      filtered = filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, selectedCategory, sortBy])

  return (
    <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Explore Projects</h1>
          <p className="text-slate-400 text-lg">Browse submitted projects and make predictions on execution milestones.</p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-3 text-slate-500" size={20} />
            <input
              type="text"
              placeholder="Search projects by name, description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
          </div>

          {/* Category & Sort */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-2 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white'
                        : 'border border-slate-700 text-slate-400 hover:border-neon-blue hover:text-neon-blue'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-2 block">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-white text-sm font-semibold focus:border-neon-blue focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="trending">Most Predictions</option>
                <option value="highest_risk">Highest Risk Score</option>
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 animate-pulse">
                <div className="h-6 bg-slate-700 rounded mb-4 w-2/3" />
                <div className="h-4 bg-slate-700 rounded mb-4" />
                <div className="h-20 bg-slate-700 rounded" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Filter className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No projects found</h3>
            <p className="text-slate-400">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}