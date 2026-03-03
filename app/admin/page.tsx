"use client";

import { Header } from "@/components/ui/Header";
import { useEffect, useState } from "react";
import { Flag, CheckCircle, Trash2, Eye } from "lucide-react";
import type { ModerationReport } from "@/types";

export default function AdminPanel() {
  const [reports, setReports] = useState<ModerationReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"pending" | "all">("pending");

  useEffect(() => {
    // Mock moderation reports
    const mockReports: ModerationReport[] = [
      {
        id: "1",
        reported_by: "user-456",
        content_type: "project",
        content_id: "proj-123",
        reason: "Spam content",
        status: "pending",
        created_at: new Date(Date.now() - 1800000).toISOString(),
      },
      {
        id: "2",
        reported_by: "user-789",
        content_type: "discussion",
        content_id: "disc-456",
        reason: "Inappropriate language",
        status: "pending",
        created_at: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "3",
        reported_by: "user-321",
        content_type: "user",
        content_id: "user-100",
        reason: "Suspicious activity",
        status: "reviewed",
        created_at: new Date(Date.now() - 86400000).toISOString(),
      },
    ];
    setReports(mockReports);
    setLoading(false);
  }, []);

  const handleApprove = (id: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r))
    );
  };

  const handleReject = (id: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "rejected" } : r))
    );
  };

  const filteredReports =
    filter === "pending" ? reports.filter((r) => r.status === "pending") : reports;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-400";
      case "approved":
        return "text-green-400";
      case "rejected":
        return "text-red-400";
      default:
        return "text-slate-400";
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-dark py-12 px-4">
        <div className="container-tight">
          {/* Admin Header */}
          <div className="flex items-center gap-3 mb-12">
            <Flag size={32} className="text-red-400" />
            <div>
              <h1 className="text-4xl font-bold">Moderation Panel</h1>
              <p className="text-slate-400">Manage community reports</p>
            </div>
          </div>

          {/* Filter */}
          <div className="flex gap-3 mb-8">
            {(["pending", "all"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filter === f
                    ? "bg-gradient-cyber text-white"
                    : "glass border border-cyber border-opacity-20 hover:border-opacity-50"
                }`}
              >
                {f === "pending" ? `Pending (${reports.filter(r => r.status === "pending").length})` : "All Reports"}
              </button>
            ))}
          </div>

          {/* Reports List */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-400">Loading reports...</p>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400">No reports to review</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="glass glass-light border border-cyber p-6 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`font-bold ${getStatusColor(report.status)}`}>
                          {report.status.toUpperCase()}
                        </span>
                        <span className="px-2 py-1 bg-slate-700 bg-opacity-30 rounded text-xs">
                          {report.content_type}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mb-2">
                        {report.reason}
                      </p>
                      <p className="text-xs text-slate-500">
                        Reported {new Date(report.created_at).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button className="p-2 glass border border-cyber rounded-lg hover:border-cyber-300 transition">
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>

                  {report.status === "pending" && (
                    <div className="flex gap-2 pt-4 border-t border-cyber border-opacity-20">
                      <button
                        onClick={() => handleApprove(report.id)}
                        className="flex items-center gap-2 flex-1 py-2 px-4 bg-green-500 bg-opacity-20 border border-green-500 border-opacity-50 rounded hover:bg-opacity-30 transition font-semibold text-green-400"
                      >
                        <CheckCircle size={16} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(report.id)}
                        className="flex items-center gap-2 flex-1 py-2 px-4 bg-red-500 bg-opacity-20 border border-red-500 border-opacity-50 rounded hover:bg-opacity-30 transition font-semibold text-red-400"
                      >
                        <Trash2 size={16} />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}