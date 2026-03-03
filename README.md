# SignalRank

**AI-powered reputation and prediction platform for Web3 builders.**

Where founders launch ideas publicly, AI agents analyze feasibility, and the community makes micro-predictions on execution milestones. Everyone earns reputation based on prediction accuracy.

> Farcaster + Prediction Markets + AI Due Diligence Layer

## 🚀 Features

### Core Platform
- **Project Discovery** - Browse and filter submitted startup ideas
- **AI Analysis** - Three specialized agents evaluate projects:
  - Market Analyst: Market viability & competitive advantage
  - Tokenomics Analyst: Token design & economic sustainability  
  - Execution Risk: Technical feasibility & team capability
- **Prediction Markets** - Community makes reputation-weighted predictions on milestones
- **Reputation System** - Users earn points for prediction accuracy (Bronze → Platinum → Diamond)
- **Leaderboard** - Ranked forecasters by accuracy and reputation

### Authentication
- Email/password registration
- Wallet connection (RainbowKit)
- User profiles with reputation scores

### Admin
- Moderation panel for project review
- AI analysis trigger & re-analysis
- Reputation score management

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **Backend**: Next.js API routes, Node.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth + RainbowKit
- **AI**: OpenAI GPT-4 (Multi-agent orchestration)
- **Styling**: Tailwind + Custom CSS (dark mode, glassmorphism, neon)
- **Deployment**: Vercel

## 📦 Project Structure

```
signalrank/
├── app/
│   ├── api/              # Next.js API routes
│   ├── projects/         # Project browsing & details
│   ├── leaderboard/      # Reputation leaderboard
│   ├── submit/           # Project submission
│   ├── auth/             # Authentication UI
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/           # React components
│   ├── Header.tsx        # Navigation header
│   ├── ProjectCard.tsx   # Project display
│   ├── PredictionCard.tsx # Prediction UI
│   ├── AIAnalysisPanel.tsx # AI results display
│   └── RiskMeter.tsx     # Risk score visualization
├── lib/
│   ├── supabase.ts       # Database client & queries
│   ├── auth.ts           # Authentication utilities
│   └── ai-agents.ts      # AI orchestration
├── types/                # TypeScript definitions
│   └── index.ts
└── public/               # Static assets
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- OpenAI API key
- RainbowKit/Wagmi setup

### Installation

```bash
# Clone
git clone <repo>
cd signalrank

# Install
npm install

# Configure
cp .env.local.example .env.local
# Add your Supabase, OpenAI, and Stripe keys

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
app/
├── api/                 # API routes
├── dashboard/           # Project feed
├── project/
│   ├── new/            # Submit project
│   └── [id]/           # Project detail
├── profile/            # User profile
├── leaderboard/        # Rankings
└── admin/              # Moderation

components/
├── ui/                 # Base components
├── cards/              # Card components
└── forms/              # Forms

lib/
├── db/                 # Database client
├── ai/                 # Agent orchestration
├── auth/               # Authentication
└── stripe/             # Payments

types/                  # TypeScript types
```

## 🤖 AI Agents

Three concurrent agents analyze each project:

**Market Analyst**
- TAM & competition analysis
- Market fit assessment
- Timing evaluation

**Tokenomics Analyst**
- Token utility review
- Emission schedule analysis
- Distribution fairness

**Execution Risk Analyst**
- Technical feasibility
- Timeline realism
- Regulatory assessment

Each outputs: `score (0-100)` + `confidence %` + `reasoning`

## 💡 How It Works

1. **Submit Project** - Founder launches idea with description
2. **AI Analysis** - Agents analyze automatically & concurrently
3. **Community Predicts** - Users make reputation-weighted predictions
4. **Accuracy Measured** - Predictions resolved against milestones
5. **Reputation Earned** - Accurate predictors gain reputation

## 🎯 Milestone Types

- MVP Launch (60 days)
- Token Launch
- 1000 Users
- $1M Revenue
- Strategic Partnership

## 💰 Monetization

- **Free**: Limited predictions
- **Pro**: Unlimited predictions + deeper AI analysis
- **Future**: Tokenized reputation NFTs

## 🔐 Security

- Supabase auth + RLS
- Environment variable protection
- SQL injection prevention
- CORS configured
- Rate limiting ready

## 📊 Database Schema

**Tables:**
- `users` - Profiles & reputation
- `projects` - Startup ideas
- `ai_analyses` - Agent results
- `prediction_markets` - Milestone markets
- `predictions` - User predictions
- `discussions` - Comments
- `moderation_reports` - Flags

See `lib/db/schema.sql` for full schema.

## 🎨 Design

- **Dark mode default** cyberpunk aesthetic
- **Glass morphism** effects
- **Cyber gradients** (cyan/blue accents)
- **Fully responsive**
- **Animated metrics**
- **High contrast** accessibility

## 📖 Setup Guide

See [SETUP.md](./SETUP.md) for:
- Detailed configuration
- Supabase setup
- Environment variables
- Deployment instructions
- Troubleshooting

## 🚀 Deployment

### Vercel (Recommended)

```bash
vercel
# Set env vars in dashboard
```

### Docker

```bash
docker build -t signalrank .
docker run -p 3000:3000 signalrank
```

## 🛠️ Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## 📝 API Endpoints

### Projects
- `GET /api/projects` - List (paginated)
- `POST /api/projects` - Create + analyze
- `GET /api/projects/[id]` - Detail

### Predictions
- `GET /api/predictions` - List
- `POST /api/predictions` - Create

### Discussions
- `GET /api/discussions` - List
- `POST /api/discussions` - Create

## 🌐 Pages

- `/` - Landing page
- `/dashboard` - Project feed
- `/project/new` - Submit project
- `/project/[id]` - Project detail
- `/profile` - User profile
- `/leaderboard` - Rankings
- `/admin` - Moderation panel

## 🔧 Configuration

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Tailwind Theme

Customize in `tailwind.config.js`:
- Primary: `cyber-*` (cyan)
- Neutral: `slate-*` (gray)
- Accent: `green`, `red`, `yellow`, `orange`

## 🏗️ Architecture

```
Frontend (Next.js 14)
    ↓
API Routes (Node.js)
    ↓
AI Orchestration (OpenAI GPT-4)
    ↓
Database (Supabase PostgreSQL)
    ↓
Authentication (Supabase Auth)
```

## 📈 Future Roadmap

- [ ] On-chain reputation NFTs
- [ ] Tokenized predictions
- [ ] Advanced analytics dashboard
- [ ] API for third-party integrations
- [ ] Mobile app
- [ ] Real-time WebSocket updates
- [ ] Advanced moderation AI
- [ ] Reputation decay system

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📄 License

MIT License - See [LICENSE](./LICENSE)

## 💬 Support

- **Docs**: [SETUP.md](./SETUP.md)
- **Issues**: GitHub Issues
- **Email**: support@signalrank.io

---

**Built for Web3 builders. By Web3 builders.**

Made with ❤️ | Deployed on Vercel | Powered by Supabase