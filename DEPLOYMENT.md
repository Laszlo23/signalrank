# SignalRank Deployment Guide

## Overview

SignalRank is production-ready and can be deployed to multiple platforms. This guide covers setup and deployment.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Supabase project created with schema
- [ ] OpenAI API key obtained
- [ ] Custom domain configured (optional)
- [ ] SSL certificate ready
- [ ] Database backups configured
- [ ] Monitoring/logging setup
- [ ] Admin user created
- [ ] Rate limiting configured
- [ ] CORS policy reviewed

## Environment Variables

Create `.env.local` with all required variables:

```env
# Supabase (Required)
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# OpenAI (Required for AI analysis)
OPENAI_API_KEY=sk-...

# Stripe (Optional for Pro tier)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...

# RainbowKit (Optional for wallet)
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=abc123...

# App Configuration
NEXT_PUBLIC_APP_URL=https://signalrank.com
NODE_ENV=production
```

## Deployment Options

### Option 1: Vercel (Recommended)

**Easiest deployment with best DX.**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod

# Or use Git auto-deploy
# Connect GitHub repo in Vercel dashboard
```

**In Vercel Dashboard:**
1. Go to Settings → Environment Variables
2. Add all `.env.local` variables
3. Deploy will trigger on git push

### Option 2: Docker + Heroku

```bash
# Create Dockerfile
cat > Dockerfile << 'DOCKERFILE'
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
DOCKERFILE

# Build image
docker build -t signalrank:latest .

# Test locally
docker run -p 3000:3000 --env-file .env.local signalrank:latest

# Deploy to Heroku
heroku login
heroku create signalrank
heroku config:set NEXT_PUBLIC_SUPABASE_URL=... 
# (add all env vars)
git push heroku main
```

### Option 3: Docker + AWS ECS

```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin [account-id].dkr.ecr.us-east-1.amazonaws.com

docker tag signalrank:latest [account-id].dkr.ecr.us-east-1.amazonaws.com/signalrank:latest
docker push [account-id].dkr.ecr.us-east-1.amazonaws.com/signalrank:latest

# Create ECS task definition and service
# (see AWS ECS documentation)
```

### Option 4: Self-Hosted (VPS)

```bash
# SSH into VPS
ssh ubuntu@your-server.com

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/signalrank.git
cd signalrank

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start "npm start" --name signalrank

# Setup auto-restart on reboot
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt install nginx
# Configure nginx.conf to proxy to localhost:3000
```

## Database Setup (Supabase)

### 1. Create Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization and enter project details
4. Set database password (store securely)
5. Wait for database to be created

### 2. Run Schema

1. Go to SQL Editor
2. Copy entire `lib/db/schema.sql`
3. Paste and execute
4. Wait for all tables to be created

### 3. Enable Row Level Security (RLS)

For production, enable RLS:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE prediction_markets ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussions ENABLE ROW LEVEL SECURITY;
ALTER TABLE discussion_replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE moderation_reports ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (example for users table)
CREATE POLICY "Users can read own data"
ON users FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON users FOR UPDATE
USING (auth.uid() = id);
```

### 4. Setup Backups

In Supabase Dashboard:
1. Go to Settings → Backups
2. Enable automatic daily backups
3. Set retention period (14 days minimum)
4. Test restore procedure

## Production Best Practices

### Security

```typescript
// Enable CORS protection
const allowedOrigins = [process.env.NEXT_PUBLIC_APP_URL];

// Implement rate limiting
import rateLimit from "express-rate-limit";
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

// Use helmet for security headers
import helmet from "helmet";
app.use(helmet());

// Validate input
const schema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().min(1).max(5000),
});
```

### Monitoring

Setup logging and monitoring:

```bash
# Install Sentry
npm install @sentry/next

# Initialize in app
// app/layout.tsx
import * as Sentry from "@sentry/next";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
});
```

### Performance

- Enable caching in Vercel/nginx
- Use CDN for images
- Implement database query optimization
- Setup monitoring dashboards

### Scaling

- Database connection pooling
- Cache prediction results (Redis optional)
- Use queue system for AI analysis (Bull/Bee)
- Implement pagination on lists

## Monitoring & Logging

### Vercel Analytics

```typescript
// app/layout.tsx
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout() {
  return (
    <html>
      <body>
        <YourApp />
        <Analytics />
      </body>
    </html>
  );
}
```

### Database Monitoring

In Supabase Dashboard:
1. Navigate to Monitoring
2. Set up alerts for:
   - High connection count
   - Query performance
   - Storage usage

## Backup & Recovery

### Automated Backups

Supabase handles daily backups automatically. To restore:

1. Go to Settings → Backups
2. Click "Restore from backup"
3. Select date and confirm
4. Wait for restoration (downtime: ~5 minutes)

### Manual Backup

```bash
# Export database
pg_dump \
  "postgresql://[user]:[password]@[host]:5432/[database]" \
  > backup.sql

# Restore from backup
psql \
  "postgresql://[user]:[password]@[host]:5432/[database]" \
  < backup.sql
```

## SSL/HTTPS

### Vercel
Automatic SSL with custom domain. Just add domain in Settings.

### Self-Hosted
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

## DNS Configuration

Add these records to your DNS provider:

```
CNAME record
Name: @
Value: cname.vercel-dns.com

Or if self-hosted:
A record
Name: @
Value: your-server-ip
```

## Updating in Production

```bash
# Pull latest code
git pull origin main

# Install new dependencies
npm install

# Build
npm run build

# Migrate database (if schema changes)
# Execute migration SQL in Supabase

# Restart application
# Vercel: automatic on git push
# PM2: pm2 restart signalrank
# Docker: docker-compose down && docker-compose up -d
```

## Troubleshooting Deployments

### Build Fails

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Database Connection Issues

```bash
# Check environment variables
echo $NEXT_PUBLIC_SUPABASE_URL

# Test connection
psql "postgresql://[connection-string]"
```

### API Timeouts

- Increase timeout in Next.js config
- Optimize AI prompts for speed
- Add caching layer

## Health Checks

Setup health endpoint:

```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ status: "ok" });
}
```

Monitor with:
- Vercel Monitoring
- Uptime Robot
- StatusPage.io

## Incident Response

1. **Identify Issue**
   - Check logs in Vercel/Sentry
   - Check database status
   - Check OpenAI API status

2. **Communicate**
   - Update status page
   - Notify users via email
   - Post on social media

3. **Fix**
   - Deploy hotfix
   - Verify resolution
   - Monitor metrics

4. **Post-Mortem**
   - Document incident
   - Review logs
   - Implement preventative measures

## Performance Targets

- **Page Load**: < 2 seconds
- **API Response**: < 500ms
- **Uptime**: 99.9%
- **AI Analysis**: < 30 seconds

## Cost Optimization

- Supabase: $25/month (production plan)
- OpenAI: $20-100/month (depends on usage)
- Vercel: $20/month (pro) or pay-as-you-go
- Domain: $10-15/year
- **Total: ~$75-150/month**

Scale down with:
- Supabase free tier for development
- OpenAI API budgets
- Vercel hobby plan

---

For questions, refer to [SETUP.md](./SETUP.md) or check service documentation.