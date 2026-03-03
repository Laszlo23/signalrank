# SignalRank Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    SignalRank Platform                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐      ┌──────────────────┐            │
│  │   Web Frontend   │      │  Mobile (Future) │            │
│  │   (Next.js 14)   │      │                  │            │
│  └────────┬─────────┘      └──────────────────┘            │
│           │                                                  │
│           │ HTTP/HTTPS                                      │
│           │                                                  │
│  ┌────────▼─────────────────────────────────────────┐      │
│  │         API Layer (Next.js Routes)               │      │
│  │  ─────────────────────────────────────────────── │      │
│  │  • Projects: /api/projects                       │      │
│  │  • Predictions: /api/predictions                 │      │
│  │  • Discussions: /api/discussions                 │      │
│  │  • Auth: /api/auth                               │      │
│  └────────┬──────────────────────────────────────────┘      │
│           │                                                  │
│           ├──────────────────┬──────────────────┐           │
│           │                  │                  │           │
│  ┌────────▼───────┐ ┌────────▼────────┐ ┌─────▼──────┐    │
│  │  Database      │ │ AI Orchestrator │ │ Auth Layer │    │
│  │  (Supabase)    │ │                 │ │ (Supabase) │    │
│  │                │ │  ┌───────────┐  │ │            │    │
│  │ • Users        │ │  │ Market    │  │ │ • OAuth    │    │
│  │ • Projects     │ │  │ Analyst   │  │ │ • Sessions │    │
│  │ • Predictions  │ │  │           │  │ │ • Tokens   │    │
│  │ • Discussions  │ │  ├───────────┤  │ │            │    │
│  │ • Analytics    │ │  │ Tokenomics│  │ │            │    │
│  │                │ │  │ Analyst   │  │ │            │    │
│  └────────────────┘ │  │           │  │ └────────────┘    │
│                     │  ├───────────┤  │                    │
│                     │  │ Execution │  │                    │
│                     │  │ Risk      │  │                    │
│                     │  │ Analyst   │  │                    │
│                     │  └───────────┘  │                    │
│                     │   (OpenAI GPT-4)│                    │
│                     └────────┬────────┘                     │
│                              │                              │
│                     ┌────────▼────────┐                    │
│                     │  External APIs  │                    │
│                     │  ────────────── │                    │
│                     │ • OpenAI (AI)   │                    │
│                     │ • Stripe (Pay)  │                    │
│                     │ • RainbowKit    │                    │
│                     └─────────────────┘                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Custom CSS
- **State**: Zustand (lightweight)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx, date-fns

### Backend
- **Runtime**: Node.js
- **Server**: Next.js API Routes
- **Language**: TypeScript

### Database
- **Provider**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: PostgreSQL subscriptions
- **Backups**: Automatic daily

### AI/ML
- **Provider**: OpenAI
- **Model**: GPT-4 Turbo
- **Integration**: Multi-agent orchestration
- **Processing**: Concurrent analysis

### Infrastructure
- **Deployment**: Vercel (primary)
- **Alternative**: Docker, self-hosted, AWS
- **Monitoring**: Vercel Analytics, Sentry
- **CDN**: Vercel Edge Network

### Payment (Optional)
- **Provider**: Stripe
- **Features**: Subscription, payment processing

### Wallet (Optional)
- **RainbowKit**: Wallet connection UI
- **Wagmi**: Ethereum hooks
- **Viem**: Type-safe Ethereum

## Data Flow

### 1. Project Submission Flow

```
User submits project
    │
    ├─> Store in projects table
    │
    ├─> Trigger AI Orchestrator
    │   │
    │   ├─> Market Analyst Agent
    │   │   └─> OpenAI API → Analysis
    │   │
    │   ├─> Tokenomics Agent (concurrent)
    │   │   └─> OpenAI API → Analysis
    │   │
    │   └─> Execution Risk Agent (concurrent)
    │       └─> OpenAI API → Analysis
    │
    └─> Store results in ai_analyses table
        └─> Return to client with analysis
```

### 2. Prediction Flow

```
User makes prediction
    │
    ├─> Validate input
    │
    ├─> Store prediction in predictions table
    │
    ├─> Update market statistics
    │   └─> Recalculate YES/NO probabilities
    │
    ├─> Update user reputation (if resolved)
    │
    └─> Return prediction with updated odds
```

### 3. Discussion Flow

```
User posts comment
    │
    ├─> Validate content
    │
    ├─> Store in discussions/discussion_replies
    │
    ├─> Increment discussion count
    │
    ├─> Check moderation queue (future: AI moderation)
    │
    └─> Broadcast to other viewers (future: WebSocket)
```

## Database Schema

### Core Tables

```sql
users
├── id (UUID, PK)
├── email (unique)
├── wallet_address (unique, nullable)
├── username (unique)
├── reputation_score (float)
├── pro_tier (boolean)
└── created_at, updated_at

projects
├── id (UUID, PK)
├── creator_id (FK → users)
├── title, description
├── category (enum)
├── stage (enum)
├── status (active/archived)
├── view_count
└── created_at, updated_at

ai_analyses
├── id (UUID, PK)
├── project_id (FK → projects, unique)
├── market_analyst_* (score, confidence, reasoning)
├── tokenomics_analyst_* (score, confidence, reasoning)
├── execution_risk_analyst_* (score, confidence, reasoning)
├── aggregate_score, aggregate_confidence
└── created_at

prediction_markets
├── id (UUID, PK)
├── project_id (FK → projects)
├── milestone_type (enum)
├── total_yes_stake, total_no_stake
├── deadline
├── resolved_at, outcome
└── created_at

predictions
├── id (UUID, PK)
├── user_id (FK → users)
├── project_id (FK → projects)
├── market_id (FK → prediction_markets)
├── prediction_type (yes/no)
├── confidence (0-100)
├── stake (float)
├── status (active/resolved/expired)
├── outcome (correct/incorrect/null)
└── created_at, updated_at

discussions
├── id (UUID, PK)
├── project_id (FK → projects)
├── user_id (FK → users)
├── content (text)
└── created_at, updated_at

discussion_replies
├── id (UUID, PK)
├── discussion_id (FK → discussions)
├── user_id (FK → users)
├── content (text)
└── created_at
```

## API Endpoints

### Projects
```
GET    /api/projects              - List projects (paginated)
POST   /api/projects              - Create project + analyze
GET    /api/projects/:id          - Get project detail
PATCH  /api/projects/:id          - Update project
DELETE /api/projects/:id          - Archive project
```

### Predictions
```
GET    /api/predictions           - List predictions
POST   /api/predictions           - Create prediction
PATCH  /api/predictions/:id       - Update prediction
DELETE /api/predictions/:id       - Cancel prediction
```

### Discussions
```
GET    /api/discussions           - List discussions
POST   /api/discussions           - Create discussion
PATCH  /api/discussions/:id       - Update discussion
DELETE /api/discussions/:id       - Delete discussion

GET    /api/discussions/:id/replies     - Get replies
POST   /api/discussions/:id/replies     - Create reply
```

### Users
```
GET    /api/users/profile         - Get current user
PATCH  /api/users/profile         - Update profile
GET    /api/users/:id/leaderboard - User stats
```

### Admin
```
GET    /api/admin/reports         - List moderation reports
PATCH  /api/admin/reports/:id     - Review report
```

## AI Agent System

### Architecture

```
AIOrchestrator
├── MarketAnalystAgent
│   ├── System Prompt (market context)
│   ├── Analysis Logic (TAM, competition, timing)
│   └── Output Format (JSON: score, confidence, reasoning)
│
├── TokenomicsAnalystAgent
│   ├── System Prompt (tokenomics context)
│   ├── Analysis Logic (utility, emission, distribution)
│   └── Output Format (JSON: score, confidence, reasoning)
│
└── ExecutionRiskAgent
    ├── System Prompt (execution context)
    ├── Analysis Logic (technical, timeline, regulatory)
    └── Output Format (JSON: score, confidence, reasoning)
```

### Prompting Strategy

Each agent receives:
1. **System Prompt**: Role definition
2. **Project Input**: Title, description, category, stage
3. **JSON Output**: Structured response

Example prompt:
```
You are a Market Analyst evaluating a startup.

Project: {title}
Description: {description}
Category: {category}
Stage: {stage}

Analyze and return JSON:
{
  "score": <0-100>,
  "confidence": <0-100>,
  "reasoning": "<brief analysis>",
  "key_metrics": {
    "tam": "<estimate>",
    "competition": "<level>",
    "timing": "<assessment>"
  }
}
```

### Concurrent Execution

```typescript
const [market, tokenomics, execution] = await Promise.all([
  marketAnalyst.analyze(project),
  tokenomicsAnalyst.analyze(project),
  executionRiskAgent.analyze(project)
]);
```

Reduces analysis time from 30s to ~10s.

## Reputation System

### Calculation

```
reputation_score = 
  (correct_predictions / total_predictions) * accuracy_weight +
  (network_effect_votes) * engagement_weight +
  (time_active_days / 365) * longevity_weight
```

### Updates

- +10 points: Correct prediction
- -5 points: Wrong prediction
- +1 point: Helpful discussion
- -2 points: Flagged comment

## Security Architecture

### Authentication Flow

```
User Login
    │
    ├─> Supabase Auth
    │   ├─> Email/Password
    │   ├─> Social OAuth
    │   └─> Wallet (future)
    │
    ├─> Generate JWT
    │
    ├─> Store in secure cookie
    │
    └─> API routes validate JWT
```

### Data Protection

- **Encryption**: TLS 1.3 (HTTPS)
- **Database**: Row-level security policies
- **API**: Rate limiting, input validation
- **Secrets**: Environment variables only

## Performance Optimization

### Frontend
- Code splitting: Next.js automatic
- Image optimization: Next.js `<Image>`
- CSS-in-JS: Tailwind (utility-first)
- Caching: SWR + React Query (future)

### Backend
- Database indexes: Created on foreign keys
- Query optimization: Selective projections
- Connection pooling: Supabase (built-in)
- Caching: Redis (optional, future)

### API
- Pagination: Default 20 items
- Compression: gzip (Vercel default)
- CDN: Vercel Edge Network
- Caching Headers: Set on immutable assets

## Scaling Strategy

### Phase 1 (0-1000 users)
- Single Supabase instance
- Vercel serverless
- OpenAI on-demand

### Phase 2 (1000-10000 users)
- Read replicas for Supabase
- Redis cache layer
- Queue system for AI analysis (Bull)
- CDN for assets

### Phase 3 (10000+ users)
- Sharded database
- Microservices (optional)
- Custom AI infrastructure
- Global edge functions

## Error Handling

### Strategy

```
API Error → User-friendly message → Log to Sentry → Alert team
```

### Error Codes

- 400: Bad request (validation)
- 401: Unauthorized
- 403: Forbidden
- 404: Not found
- 429: Rate limited
- 500: Server error
- 503: Service unavailable

## Monitoring & Observability

### Metrics
- Page load time
- API response time
- Error rate
- Active users
- Prediction accuracy

### Tools
- Vercel Analytics
- Sentry (error tracking)
- LogRocket (session replay)
- Custom dashboards

## Disaster Recovery

### RTO/RPO
- Recovery Time Objective: < 1 hour
- Recovery Point Objective: < 15 minutes (daily backup)

### Backup Strategy
- Supabase: Daily automatic backups
- Application: Git version control
- Assets: Vercel CDN distribution

---

For implementation details, see individual documentation files.