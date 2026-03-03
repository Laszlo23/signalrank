# SignalRank Setup Guide

A complete setup guide for deploying SignalRank locally and to production.

## Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (for database)
- OpenAI API key (for AI agents)
- RainbowKit/Wagmi setup (for wallet connection)

## Local Setup

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd signalrank
npm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Fill in your environment variables:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# OpenAI
OPENAI_API_KEY=sk-...

# Wallet Connect
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id

# Stripe (optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup (Supabase)

1. Create a new Supabase project
2. Go to SQL Editor and run the schema from `DATABASE_SCHEMA.md`
3. Enable Row Level Security (RLS) for tables:

```sql
-- Users table RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Projects table RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Predictions table RLS
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;

-- AI Analysis table RLS
ALTER TABLE ai_analysis ENABLE ROW LEVEL SECURITY;

-- Reputation table RLS
ALTER TABLE reputation ENABLE ROW LEVEL SECURITY;
```

4. Create policies for public access (adjust as needed):

```sql
-- Allow public read on projects
CREATE POLICY "Allow public read" ON projects
  FOR SELECT USING (true);

-- Allow authenticated users to create predictions
CREATE POLICY "Allow authenticated predictions" ON predictions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
signalrank/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication
│   │   ├── projects/        # Project management
│   │   └── predictions/     # Prediction handling
│   ├── projects/            # Project pages
│   ├── leaderboard/         # Leaderboard page
│   ├── submit/              # Project submission
│   ├── auth/                # Auth pages
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Header.tsx
│   ├── ProjectCard.tsx
│   ├── PredictionCard.tsx
│   ├── AIAnalysisPanel.tsx
│   └── RiskMeter.tsx
├── lib/                     # Utilities
│   ├── supabase.ts         # Database client
│   ├── auth.ts             # Authentication
│   └── ai-agents.ts        # AI orchestration
├── types/                   # TypeScript types
│   └── index.ts
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Key Features Implemented

### ✅ Landing Page
- Hero section with trust signals
- Feature overview
- Clear CTA buttons
- Professional footer

### ✅ Project Discovery
- Browse all submitted projects
- Filter by category
- Search functionality
- Sort by trending/newest/risk

### ✅ Project Details
- Full project information
- AI analysis panel with 3 agents
- Risk score visualization
- Active predictions
- Share & discussion

### ✅ Prediction Markets
- Create predictions on milestones
- Stake reputation
- Set confidence levels
- Track prediction accuracy

### ✅ Reputation System
- User reputation scores
- Accuracy tracking
- Tier system (Bronze → Diamond)
- Leaderboard with rankings

### ✅ AI Analysis Layer
- Market Analyst Agent: Market viability, competition, TAM
- Tokenomics Agent: Token design, distribution, sustainability
- Execution Risk Agent: Technical feasibility, team capability
- Aggregate scoring system

### ✅ Authentication
- Email/password signup
- Email/password signin
- Wallet connection support
- User profiles

## AI Agent Architecture

Three specialized AI agents analyze each project:

### Market Analyst Agent
Evaluates:
- Market size and growth
- Competitive advantage
- Product-market fit signals
- TAM/SAM/SOM

### Tokenomics Agent
Analyzes:
- Token distribution
- Vesting schedules
- Incentive alignment
- Economic sustainability

### Execution Risk Agent
Assesses:
- Technical feasibility
- Team track record
- GitHub activity signals
- Timeline realism

All scores are weighted and aggregated into a single risk score (0-100).

## API Endpoints

### Authentication
- `POST /api/auth` - Sign up, sign in, wallet connection

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `POST /api/projects/analyze` - Trigger AI analysis

### Predictions
- `GET /api/predictions` - List predictions
- `POST /api/predictions` - Create prediction

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

```bash
vercel deploy
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t signalrank .
docker run -p 3000:3000 signalrank
```

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL | ✅ |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Supabase anon key | ✅ |
| OPENAI_API_KEY | OpenAI API key | ✅ |
| NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID | WalletConnect v2 ID | ✅ |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | Stripe publishable key | ❌ |
| STRIPE_SECRET_KEY | Stripe secret key | ❌ |
| NEXT_PUBLIC_APP_URL | App URL | ✅ |

## Troubleshooting

### AI Analysis Failed
- Check OpenAI API key validity
- Verify rate limits not exceeded
- Check OpenAI account has credits

### Database Connection Error
- Verify Supabase URL and key
- Check database is created
- Verify RLS policies are correct

### Authentication Issues
- Clear browser cache and cookies
- Verify Supabase auth settings
- Check email/password requirements

## Performance Optimization

### Image Optimization
- Use Next.js Image component
- Optimize with Vercel's Image Optimization

### Code Splitting
- Next.js automatic route-based splitting
- Dynamic imports for heavy components

### Database Optimization
- Add indexes for frequently queried fields
- Use Supabase connection pooling

## Security Considerations

1. **Never commit `.env.local` files**
2. **Use RLS policies** on all database tables
3. **Validate all inputs** on backend
4. **Use HTTPS only** in production
5. **Implement rate limiting** on API routes
6. **Enable CORS** only for trusted domains

## Monitoring & Analytics

Recommended tools:
- Vercel Analytics for performance
- Sentry for error tracking
- PostHog for product analytics

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

For questions or issues:
- GitHub Issues: Report bugs and request features
- Discord: Join community discussions
- Email: support@signalrank.io