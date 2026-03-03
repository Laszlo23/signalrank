# SignalRank Database Schema

## Tables

### users
Stores user account information and reputation scores.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  wallet_address VARCHAR(255) UNIQUE,
  username VARCHAR(100) UNIQUE NOT NULL,
  avatar_url VARCHAR(500),
  reputation_score INTEGER DEFAULT 1000,
  total_predictions INTEGER DEFAULT 0,
  accurate_predictions INTEGER DEFAULT 0,
  accuracy_rate DECIMAL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### projects
Stores submitted startup projects with AI analysis results.

```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  logo_url VARCHAR(500),
  website_url VARCHAR(500),
  github_url VARCHAR(500),
  token_symbol VARCHAR(20),
  ai_analysis_id UUID,
  risk_score INTEGER DEFAULT 50,
  market_viability_score INTEGER DEFAULT 0,
  tokenomics_score INTEGER DEFAULT 0,
  execution_risk_score INTEGER DEFAULT 0,
  prediction_count INTEGER DEFAULT 0,
  total_reputation_bet INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### predictions
Stores user predictions on project milestones.

```sql
CREATE TABLE predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id),
  user_id UUID NOT NULL REFERENCES users(id),
  milestone VARCHAR(500) NOT NULL,
  outcome BOOLEAN,
  confidence INTEGER NOT NULL,
  reputation_stake INTEGER NOT NULL,
  resolution_date TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### ai_analysis
Stores AI agent analysis results for projects.

```sql
CREATE TABLE ai_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id),
  market_analyst_score INTEGER NOT NULL,
  market_analyst_confidence INTEGER NOT NULL,
  market_analyst_reasoning TEXT NOT NULL,
  tokenomics_score INTEGER NOT NULL,
  tokenomics_confidence INTEGER NOT NULL,
  tokenomics_reasoning TEXT NOT NULL,
  execution_risk_score INTEGER NOT NULL,
  execution_risk_confidence INTEGER NOT NULL,
  execution_risk_reasoning TEXT NOT NULL,
  aggregate_score INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### reputation
Tracks user reputation tiers and leaderboard rankings.

```sql
CREATE TABLE reputation (
  user_id UUID PRIMARY KEY REFERENCES users(id),
  total_points INTEGER DEFAULT 0,
  accurate_predictions INTEGER DEFAULT 0,
  total_predictions INTEGER DEFAULT 0,
  tier VARCHAR(50) DEFAULT 'BRONZE',
  rank INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Indexes

```sql
CREATE INDEX idx_projects_creator ON projects(creator_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_predictions_project ON predictions(project_id);
CREATE INDEX idx_predictions_user ON predictions(user_id);
CREATE INDEX idx_ai_analysis_project ON ai_analysis(project_id);
CREATE INDEX idx_reputation_tier ON reputation(tier);
CREATE INDEX idx_reputation_rank ON reputation(rank);
```

## Relationships

- **users** → **projects**: One-to-many (creator_id)
- **projects** → **ai_analysis**: One-to-one (ai_analysis_id)
- **projects** → **predictions**: One-to-many
- **users** → **predictions**: One-to-many
- **users** → **reputation**: One-to-one