"use client";

import Link from "next/link";
import { TrendingUp, Users, Zap } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project & { creator?: { username: string; avatar_url?: string } };
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/project/${project.id}`}>
      <div className="glass glass-light p-6 rounded-lg border border-cyber hover:border-cyan-400 hover-cyber group cursor-pointer h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-bold text-lg group-hover:text-cyber-300 transition mb-1">
              {project.title}
            </h3>
            <p className="text-xs text-slate-400">{project.creator?.username}</p>
          </div>
          <span className="px-2 py-1 bg-cyber bg-opacity-20 text-cyber-300 rounded text-xs font-semibold">
            {project.stage}
          </span>
        </div>

        <p className="text-sm text-slate-300 mb-4 flex-1 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
          <span className="bg-slate-700 bg-opacity-30 px-2 py-1 rounded">
            {project.category}
          </span>
          <span>{project.view_count || 0} views</span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-cyber border-opacity-20">
          <div className="flex items-center gap-1">
            <TrendingUp size={14} className="text-cyber-300" />
            <span className="text-xs text-slate-400">Market</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap size={14} className="text-cyber-300" />
            <span className="text-xs text-slate-400">Exec</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} className="text-cyber-300" />
            <span className="text-xs text-slate-400">Risk</span>
          </div>
        </div>
      </div>
    </Link>
  );
}