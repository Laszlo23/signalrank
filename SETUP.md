# SignalRank Setup Guide

A high-end Web3 SaaS platform for AI-powered reputation and predictions on startup ideas.

## Project Overview

SignalRank is a transparent AI reputation + prediction layer for Web3 builders. Founders launch ideas publicly, AI agents analyze feasibility/tokenomics/execution, and the community makes reputation-weighted predictions on key milestones.

## Prerequisites

- Node.js 18+
- npm, yarn, or pnpm
- Supabase account (free tier available)
- OpenAI API key
- Git

## Quick Start

### 1. Clone & Install Dependencies

```bash
cd signalrank
npm install
# or
yarn install
# or
pnpm install
```

### 2. Environment Setup

Create `.env.local` in the root directory and add:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI
OPENAI_API_KEY=sk-your-api-key

# Stripe (optional for Pro tier)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Wallet Connect (optional)
NEXT_PUBLIC_WALLET_CONNECT_ID=your-wc-id

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Supabase Setup

1. Create a new Supabase project
2. Go to SQL Editor
3. Run the schema from `/lib/db/schema.sql`:

```sql
-- Copy entire schema.sql content and execute
```

4. Enable Row Level Security (RLS) on tables if needed for production

### 4. Database Tables Created

- `users` - User profiles and reputation
- `projects` - Submitted startup ideas
- `ai_analyses` - AI agent analysis results
- `prediction_markets` - Prediction markets for milestones
- `predictions` - Individual user predictions
- `discussions` - Project discussions
- `discussion_replies` - Replies to discussions
- `moderation_reports` - Community moderation reports

### 5. Start Development Server

```bash
npm run dev
```

Server runs on `http://localhost:3000`

## Project Structure

```
signalrank/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── projects/      # Project management
│   │   ├── predictions/   # Prediction creation
│   │   └── auth/          # Authentication
│   ├── dashboard/         # Project feed
│   ├── project/           # Project pages
│   │   ├── new/          # Submit new project
│   │   └── [id]/         # Project detail
│   ├── profile/          # User profile
│   ├── leaderboard/      # Reputation leaderboard
│   ├── admin/            # Moderation panel
│   ├── auth/             # Auth pages
│   └── layout.tsx        # Root layout
├── components/            # React components
│   ├── ui/               # Base components
│   ├── cards/            # Card components
│   └── forms/            # Form components
├── lib/                   # Utilities & business logic
│   ├── db/               # Database client & schema
│   ├── ai/               # AI agent orchestration
│   ├── auth/             # Auth utilities
│   └── stripe/           # Payment utilities
├── types/                 # TypeScript types
├── public/                # Static assets
├── .env.local            # Environment variables (not in git)
├── tailwind.config.js    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Key Features

### 1. Project Submission

- Founders submit startup ideas with description, category, stage
- Automatically triggers 3 concurrent AI agents
- Results displayed immediately

### 2. AI Analysis Layer

**Three specialized agents:**

- **Market Analyst**: Evaluates TAM, competition, market fit
- **Tokenomics Analyst**: Analyzes token utility, emission, fairness
- **Execution Risk Analyst**: Assesses technical feasibility, timeline, risks

Each agent outputs:
- Score (0-100)
- Confidence percentage
- Detailed reasoning
- Key metrics

### 3. Prediction Markets

Community members can:
- Place predictions on project milestones
- Support "Will Launch" or "Won't Launch"
- Set confidence level
- Earn reputation for accuracy

### 4. Reputation System

- Public on-chain reputation score
- Increases based on prediction accuracy
- AI agents have their own track records
- Leaderboard ranks top forecasters

### 5. Community Discussion

- Comments on projects
- Nested replies
- Upvoting system
- Real-time updates

## AI Agent Orchestration

Located in `/lib/ai/agents.ts`:

```typescript
const orchestrator = new AIOrchestrator();
const analysis = await orchestrator.analyzeProject({
  title: "My Project",
  description: "...",
  category: "AI",
  stage: "MVP",
});
```

Returns:
```typescript
{
  market_analyst: AgentAnalysis,
  tokenomics_analyst: AgentAnalysis,
  execution_risk_analyst: AgentAnalysis,
  aggregate_score: number,
  aggregate_confidence: number,
}
```

## API Routes

### Projects

- `GET /api/projects` - List projects (paginated)
- `POST /api/projects` - Create new project + trigger analysis
- `GET /api/projects/[id]` - Get project detail

### Predictions

- `GET /api/predictions` - List predictions (filtered)
- `POST /api/predictions` - Create prediction

### Discussions

- `GET /api/discussions` - List discussions
- `POST /api/discussions` - Create discussion

## Authentication

Currently supports:
- Email/password (Supabase Auth)
- Future: Wallet connection (RainbowKit/Privy)

Protected routes require `session` from Supabase Auth.

## Styling

- **Dark mode default** with cyberpunk aesthetic
- **Tailwind CSS** for utility styling
- **Glass morphism** effects for cards
- **Cyberpunk gradient** accents
- **Fully responsive** design
- **Custom animations** for metrics

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Docker

```bash
docker build -t signalrank .
docker run -p 3000:3000 -e NEXT_PUBLIC_SUPABASE_URL=... signalrank
```

## Configuration

### Tailwind Theme

Customize colors in `tailwind.config.js`:
- Primary: `cyber-*` colors (cyan/blue)
- Backgrounds: `slate-*` colors
- Accents: `green`, `red`, `yellow`, `orange`

### OpenAI Model

Change model in `/lib/ai/agents.ts`:
```typescript
model: "gpt-4-turbo-preview" // or "gpt-3.5-turbo"
```

## Production Checklist

- [ ] Enable Row Level Security (RLS) on Supabase
- [ ] Set up authentication with email verification
- [ ] Configure Stripe for Pro tier
- [ ] Add wallet connection (RainbowKit/Privy)
- [ ] Set up monitoring (Sentry/LogRocket)
- [ ] Configure CDN for images
- [ ] Enable CORS for API routes
- [ ] Set up analytics (Vercel Analytics)
- [ ] Add rate limiting on API routes
- [ ] Configure backup strategy for database
- [ ] Set up automated moderation rules
- [ ] Create admin user roles

## Troubleshooting

### Supabase Connection Issues

Check that environment variables are correct:
```bash
echo $NEXT_PUBLIC_SUPABASE_URL
```

### AI Analysis Timeout

Increase timeout in Next.js config or use shorter prompts.

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## Development Tips

### Testing AI Agents Locally

```typescript
// In /lib/ai/agents.ts
const orchestrator = new AIOrchestrator();
const result = await orchestrator.analyzeProject({
  title: "Test Project",
  description: "Test description",
  category: "AI",
  stage: "Idea",
});
console.log(result);
```

### Database Queries

Use Supabase Studio UI:
1. Go to project dashboard
2. Click "SQL Editor"
3. Write queries directly

### Hot Reload

Server restarts automatically on file changes. If not:
```bash
npm run dev
```

## Performance Optimization

- Image optimization with Next.js `<Image>`
- Code splitting with dynamic imports
- API route caching with revalidate
- Database query optimization with indexes
- Compression enabled by default

## Security Notes

- All API routes validate authentication
- Environment variables excluded from git
- Sensitive keys stored in Supabase secrets
- SQL queries parameterized to prevent injection
- CORS configured for API endpoints

## Support & Documentation

- **Docs**: Add `/docs` page with API documentation
- **Issues**: GitHub Issues
- **Feedback**: In-app feedback form

## License

MIT

## Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

---

**Built for Web3 builders by builders.**