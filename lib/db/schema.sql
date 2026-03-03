-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  wallet_address VARCHAR(255) UNIQUE,
  username VARCHAR(100) UNIQUE NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  reputation_score FLOAT DEFAULT 0,
  pro_tier BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  logo_url TEXT,
  category VARCHAR(50) NOT NULL,
  stage VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  featured BOOLEAN DEFAULT FALSE,
  view_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- AI Analysis table
CREATE TABLE IF NOT EXISTS ai_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL UNIQUE REFERENCES projects(id) ON DELETE CASCADE,
  market_analyst_score FLOAT NOT NULL,
  market_analyst_confidence FLOAT NOT NULL,
  market_analyst_reasoning TEXT NOT NULL,
  market_analyst_metrics JSONB,
  tokenomics_analyst_score FLOAT NOT NULL,
  tokenomics_analyst_confidence FLOAT NOT NULL,
  tokenomics_analyst_reasoning TEXT NOT NULL,
  tokenomics_analyst_metrics JSONB,
  execution_risk_analyst_score FLOAT NOT NULL,
  execution_risk_analyst_confidence FLOAT NOT NULL,
  execution_risk_analyst_reasoning TEXT NOT NULL,
  execution_risk_analyst_metrics JSONB,
  aggregate_score FLOAT NOT NULL,
  aggregate_confidence FLOAT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Prediction Markets table
CREATE TABLE IF NOT EXISTS prediction_markets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  milestone_type VARCHAR(100) NOT NULL,
  total_yes_stake FLOAT DEFAULT 0,
  total_no_stake FLOAT DEFAULT 0,
  deadline TIMESTAMPTZ NOT NULL,
  resolved_at TIMESTAMPTZ,
  outcome VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Predictions table
CREATE TABLE IF NOT EXISTS predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  market_id UUID NOT NULL REFERENCES prediction_markets(id) ON DELETE CASCADE,
  prediction_type VARCHAR(20) NOT NULL,
  confidence FLOAT NOT NULL,
  stake FLOAT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  outcome VARCHAR(20),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Discussions table
CREATE TABLE IF NOT EXISTS discussions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Discussion Replies table
CREATE TABLE IF NOT EXISTS discussion_replies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  discussion_id UUID NOT NULL REFERENCES discussions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Moderation Reports table
CREATE TABLE IF NOT EXISTS moderation_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reported_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_type VARCHAR(50) NOT NULL,
  content_id VARCHAR(255) NOT NULL,
  reason TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_projects_creator_id ON projects(creator_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_predictions_user_id ON predictions(user_id);
CREATE INDEX idx_predictions_project_id ON predictions(project_id);
CREATE INDEX idx_predictions_status ON predictions(status);
CREATE INDEX idx_discussions_project_id ON discussions(project_id);
CREATE INDEX idx_discussions_user_id ON discussions(user_id);
CREATE INDEX idx_moderation_reports_status ON moderation_reports(status);