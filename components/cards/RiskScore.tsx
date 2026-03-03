"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface RiskScoreProps {
  score: number;
  confidence?: number;
  size?: "sm" | "md" | "lg";
}

export function RiskScore({ score, confidence = 75, size = "md" }: RiskScoreProps) {
  const sizeMap = {
    sm: { w: 80, h: 80, fontSize: 16 },
    md: { w: 120, h: 120, fontSize: 24 },
    lg: { w: 160, h: 160, fontSize: 32 },
  };

  const dims = sizeMap[size];

  const getColor = (score: number) => {
    if (score >= 75) return "#10b981";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  const data = [
    { name: "score", value: score },
    { name: "remaining", value: 100 - score },
  ];

  const color = getColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div style={{ width: dims.w, height: dims.h }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={dims.w * 0.35}
              outerRadius={dims.w * 0.5}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
            >
              <Cell fill={color} />
              <Cell fill="rgba(100, 116, 139, 0.2)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center"
          style={{ width: dims.w, height: dims.h }}
        >
          <div style={{ fontSize: `${dims.fontSize}px` }} className="font-bold" style={{ color }}>
            {Math.round(score)}
          </div>
        </div>
      </div>
      <div className="text-center text-xs">
        <p className="text-slate-400">Confidence: {Math.round(confidence)}%</p>
      </div>
    </div>
  );
}