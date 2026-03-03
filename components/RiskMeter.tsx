'use client'

import React from 'react'

interface RiskMeterProps {
  score: number
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export function RiskMeter({ score, label = 'Risk Score', size = 'md' }: RiskMeterProps) {
  const percentage = Math.min(100, Math.max(0, score))
  const colors = {
    high: 'from-red-500 to-red-600',
    medium: 'from-yellow-500 to-yellow-600',
    low: 'from-green-500 to-green-600',
  }

  let riskLevel = colors.high
  if (percentage >= 60) riskLevel = colors.low
  else if (percentage >= 40) riskLevel = colors.medium

  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${sizeMap[size]}`}>
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 282.7} 282.7`}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className={`stop-color-current text-${riskLevel.split('-')[1]}-500`} />
              <stop offset="100%" className={`stop-color-current text-${riskLevel.split('-')[1]}-600`} />
            </linearGradient>
          </defs>
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="#00d4ff"
            className="text-2xl font-bold"
          >
            {percentage}
          </text>
        </svg>
      </div>
      {label && <p className="text-xs text-slate-400 text-center">{label}</p>}
    </div>
  )
}