'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SubmitProjectPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'AI',
    website_url: '',
    github_url: '',
    token_symbol: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const categories = ['AI', 'DEFI', 'NFT', 'INFRASTRUCTURE', 'SOCIAL', 'OTHER']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Redirect to project detail page
      router.push('/projects/1')
    } catch (error) {
      console.error('Error submitting project:', error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-32 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Submit Your Project</h1>
          <p className="text-slate-400 text-lg">
            Share your startup idea with the community. AI agents will analyze your project, and users will make predictions on your execution milestones.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Project Name *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., NeuroDAO"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
            <p className="text-xs text-slate-500 mt-2">Keep it clear and memorable</p>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white focus:border-neon-blue focus:outline-none transition-all"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your project, target market, and key differentiators. Be specific about your vision and roadmap."
              required
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
            <p className="text-xs text-slate-500 mt-2">{formData.description.length}/1000 characters</p>
          </div>

          {/* Token Symbol */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Token Symbol (optional)</label>
            <input
              type="text"
              name="token_symbol"
              value={formData.token_symbol}
              onChange={handleChange}
              placeholder="e.g., NEURO"
              maxLength={6}
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
            <p className="text-xs text-slate-500 mt-2">For token-based projects only</p>
          </div>

          {/* Website URL */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Website (optional)</label>
            <input
              type="url"
              name="website_url"
              value={formData.website_url}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
          </div>

          {/* GitHub URL */}
          <div>
            <label className="block text-sm font-semibold text-white mb-3">GitHub Repository (optional)</label>
            <input
              type="url"
              name="github_url"
              value={formData.github_url}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
              className="w-full px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white placeholder-slate-500 focus:border-neon-blue focus:outline-none transition-all"
            />
            <p className="text-xs text-slate-500 mt-2">Helps AI agents evaluate execution feasibility</p>
          </div>

          {/* Disclaimer */}
          <div className="rounded-lg border border-yellow-600/30 bg-yellow-500/10 p-4">
            <p className="text-sm text-yellow-200">
              By submitting your project, you agree to public analysis by AI agents and community predictions. This is not financial advice.
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Project'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3 rounded-lg border border-slate-700 text-slate-400 font-semibold hover:border-slate-600 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}