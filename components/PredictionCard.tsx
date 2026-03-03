'use client'

import React, { useState } from 'react'
import { Prediction } from '@/types'
import { formatDistanceToNow } from 'date-fns'

interface PredictionCardProps {
  prediction: Prediction
  onPlace?: (confidence: number, stake: number) => void
}

export function PredictionCard({ prediction, onPlace }: PredictionCardProps) {
  const [confidence, setConfidence] = useState(50)
  const [stake, setStake] = useState(100)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    await onPlace?.(confidence, stake)
    setIsSubmitting(false)
  }

  const daysUntilResolution = Math.ceil(
    (new Date(prediction.resolution_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 hover:border-neon-purple hover:shadow-lg hover:shadow-neon-purple/20 transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h4 className="text-base font-semibold text-white mb-2">{prediction.milestone}</h4>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 rounded-full border border-slate-600 bg-slate-700/50 text-slate-300">
              Resolves in {daysUntilResolution} days
            </span>
          </div>
        </div>
      </div>

      {/* Prediction Stats */}
      <div className="grid grid-cols-3 gap-3 py-4 border-t border-slate-700">
        <div>
          <p className="text-xs text-slate-500 mb-1">Your Confidence</p>
          <p className="text-lg font-semibold text-neon-blue">{prediction.confidence}%</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">Your Stake</p>
          <p className="text-lg font-semibold text-neon-green">{prediction.reputation_stake} rep</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">Status</p>
          <p className="text-xs font-semibold text-yellow-400">
            {prediction.outcome === null ? 'PENDING' : prediction.outcome ? 'WIN' : 'LOSS'}
          </p>
        </div>
      </div>

      {/* Prediction Form (if not resolved) */}
      {prediction.outcome === null && onPlace && (
        <div className="border-t border-slate-700 pt-4 mt-4 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-400 mb-2 block">Confidence Level</label>
            <input
              type="range"
              min="0"
              max="100"
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-blue"
            />
            <p className="text-sm font-semibold text-neon-blue mt-2">{confidence}%</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 mb-2 block">Reputation Stake</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="10"
                max="10000"
                value={stake}
                onChange={(e) => setStake(Number(e.target.value))}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-600 bg-slate-800 text-white text-sm font-semibold focus:border-neon-blue focus:outline-none"
              />
              <span className="text-sm text-slate-400">rep</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full py-2 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink text-white font-semibold text-sm hover:shadow-lg hover:shadow-neon-purple/50 transition-all duration-300 disabled:opacity-50"
          >
            {isSubmitting ? 'Placing Prediction...' : 'Place Prediction'}
          </button>
        </div>
      )}
    </div>
  )
}