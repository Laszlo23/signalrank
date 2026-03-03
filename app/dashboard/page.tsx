"use client";

import { Header } from "@/components/ui/Header";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { useEffect, useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects?page=1&limit=20");
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const categories = [
    "All",
    "AI",
    "DeFi",
    "NFT",
    "Infrastructure",
    "Social",
    "Gaming",
    "Other",
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Projects</h1>
              <p className="text-slate-400">
                Discover and predict on Web3 startup ideas
              </p>
            </div>
            <Link
              href="/project/new"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Launch Project</span>
            </Link>
          </div>

          {/* Search & Filter */}
          <div className="mb-12 space-y-4">
            <div className="relative">
              <Search
                size={20}
                className="absolute left-3 top-3 text-slate-500"
              />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <Filter size={18} className="text-slate-500 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition flex-shrink-0 ${
                    category === cat
                      ? "bg-cyber text-white"
                      : "glass border border-cyber border-opacity-20 hover:border-opacity-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Loading projects...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400 mb-4">No projects found</p>
              <Link
                href="/project/new"
                className="text-cyber-300 hover:underline"
              >
                Be the first to submit one
              </Link>
            </div>
          ) : (
            <div className="grid-responsive">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}