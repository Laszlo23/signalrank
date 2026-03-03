# SignalRank - Quick Start (5 Minutes)

## Step 1: Clone & Install (1 min)
```bash
git clone <repo> && cd signalrank
npm install
```

## Step 2: Configure Environment (2 min)
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
OPENAI_API_KEY=sk-xxx
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 3: Database Setup (1 min)

1. Create Supabase project
2. Copy `DATABASE_SCHEMA.md` SQL into Supabase SQL Editor
3. Run all queries

## Step 4: Run Locally (1 min)
```bash
npm run dev
```

Open: http://localhost:3000

---

## 🎯 Key Pages

| Page | Route | Purpose |
|------|-------|---------|
| Landing | `/` | Hero + features |
| Projects | `/projects` | Browse ideas |
| Detail | `/projects/1` | View AI analysis |
| Submit | `/submit` | Create project |
| Leaderboard | `/leaderboard` | Rankings |
| Auth | `/auth` | Login/signup |

---

## 📁 Important Files

- `app/globals.css` - Colors & theme
- `lib/ai-agents.ts` - AI prompts
- `lib/supabase.ts` - Database
- `types/index.ts` - Data types
- `tailwind.config.ts` - Tailwind theme

---

## 🚀 Deploy to Vercel

```bash
git push
# Vercel auto-deploys
```

Add env vars in Vercel dashboard, then done!

---

## 📚 Full Documentation

- `README.md` - Overview
- `SETUP_GUIDE.md` - Detailed setup
- `DATABASE_SCHEMA.md` - DB schema
- `ARCHITECTURE.md` - System design

---

## 🆘 Troubleshooting

**Database connection error?**
- Check Supabase URL & key
- Verify schema created

**AI analysis failing?**
- Check OpenAI API key
- Verify account has credits

**Styles not loading?**
- Run `npm run dev` (not build)
- Clear browser cache

---

Ready? Start at http://localhost:3000 🚀