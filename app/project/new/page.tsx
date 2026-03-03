"use client";

import { Header } from "@/components/ui/Header";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "AI",
    stage: "Idea",
    logo_url: "",
  });

  const categories = ["AI", "DeFi", "NFT", "Infrastructure", "Social", "Gaming", "Other"];
  const stages = ["Idea", "MVP", "Beta", "Live", "Scale"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/project/${data.project.id}`);
      }
    } catch (error) {
      console.error("Error creating project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight max-w-2xl">
          <h1 className="text-4xl font-bold mb-2">Launch Your Project</h1>
          <p className="text-slate-400 mb-12">
            Submit your startup idea for AI analysis and community predictions
          </p>

          <form onSubmit={handleSubmit} className="glass glass-light border border-cyber p-8 rounded-lg">
            {/* Title */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Project Name</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Quantum Finance Protocol"
                required
                className="w-full px-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
              />
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your project, market opportunity, and vision..."
                rows={6}
                required
                className="w-full px-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
              />
            </div>

            {/* Category & Stage */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Stage</label>
                <select
                  name="stage"
                  value={formData.stage}
                  onChange={handleChange}
                  className="w-full px-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
                >
                  {stages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Logo URL */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-2">Logo URL (optional)</label>
              <input
                type="url"
                name="logo_url"
                value={formData.logo_url}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
                className="w-full px-4 py-3 glass border border-cyber rounded-lg focus:outline-none focus:border-cyber-300 transition"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-cyber text-white rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader size={18} className="animate-spin" />}
              {loading ? "Analyzing..." : "Launch Project & Trigger AI Analysis"}
            </button>

            <p className="text-xs text-slate-400 text-center mt-4">
              Your project will be analyzed by 3 AI agents simultaneously
            </p>
          </form>
        </div>
      </main>
    </>
  );
}