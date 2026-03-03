// Auth & User Types
export interface User {
  id: string;
  email: string;
  wallet_address?: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  reputation_score: number;
  created_at: string;
  updated_at: string;
}

export interface UserProfile extends User {
  prediction_accuracy: number;
  total_predictions: number;
  correct_predictions: number;
  pro_tier: boolean;
}

// Project Types
export interface Project {
  id: string;
  creator_id: string;
  title: string;
  description: string;
  logo_url?: string;
  category: "AI" | "DeFi" | "NFT" | "Infrastructure" | "Social" | "Gaming" | "Other";
  stage: "Idea" | "MVP" | "Beta" | "Live" | "Scale";
  status: "active" | "archived";
  featured: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectDetail extends Project {
  creator: User;
  ai_analysis: AIAnalysis;
  risk_score: number;
  predictions_count: number;
  discussions_count: number;
}

// AI Analysis Types
export interface AIAnalysis {
  id: string;
  project_id: string;
  market_analyst: AgentAnalysis;
  tokenomics_analyst: AgentAnalysis;
  execution_risk_analyst: AgentAnalysis;
  aggregate_score: number;
  aggregate_confidence: number;
  created_at: string;
}

export interface AgentAnalysis {
  agent_name: string;
  score: number;
  confidence: number;
  reasoning: string;
  key_metrics: Record<string, string | number>;
}

// Prediction Types
export interface Prediction {
  id: string;
  user_id: string;
  project_id: string;
  milestone_type:
    | "mvp_launch"
    | "token_launch"
    | "user_target"
    | "revenue_target"
    | "partnership";
  prediction_type: "yes" | "no";
  confidence: number;
  stake: number;
  deadline: string;
  status: "active" | "resolved" | "expired";
  outcome?: "correct" | "incorrect" | "null";
  created_at: string;
}

export interface PredictionMarket {
  id: string;
  project_id: string;
  milestone_type: string;
  total_yes_stake: number;
  total_no_stake: number;
  yes_probability: number;
  deadline: string;
  resolved_at?: string;
  outcome?: string;
}

// Discussion Types
export interface Discussion {
  id: string;
  project_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  replies_count: number;
  likes_count: number;
}

export interface DiscussionReply {
  id: string;
  discussion_id: string;
  user_id: string;
  content: string;
  created_at: string;
  likes_count: number;
}

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number;
  user: User;
  prediction_accuracy: number;
  total_predictions: number;
  reputation_score: number;
}

// Moderation Types
export interface ModerationReport {
  id: string;
  reported_by: string;
  content_type: "project" | "discussion" | "user";
  content_id: string;
  reason: string;
  status: "pending" | "reviewed" | "approved" | "rejected";
  created_at: string;
}