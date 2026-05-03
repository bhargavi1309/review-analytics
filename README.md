# ReviewLens — Amazon Review Analytics

> Paste an Amazon ASIN → get a full competitive intelligence report: purchase criteria, sentiment heatmap, revenue estimates, and gap analysis for your listing vs 9 competitors.

**Built with:** Rainforest API + Claude API + Python FastAPI + React

---

## What it does

1. **Scrapes** your Amazon listing + 9 auto-detected competitors (Rainforest API)
2. **Collects** 1,000+ reviews per listing
3. **Analyzes** with Claude to extract:
   - 5–8 key purchase criteria (what customers actually care about)
   - Score for each listing on each criterion
   - Key phrases from reviews per criterion
   - Gaps in your listing vs competitors
   - Your strengths to double down on
4. **Estimates** monthly revenue via BSR-to-sales methodology
5. **Displays** a beautiful interactive dashboard

---

## Quick Start (Demo mode — no API keys needed)

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/review-analytics.git
cd review-analytics

# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend (separate terminal)
cd ../frontend
npm install
npm start
```

Open http://localhost:3000, click **Try Demo** — no API keys needed.

---

## Live Mode (real Amazon data)

### 1. Get a Rainforest API key
Sign up at [rainforestapi.com](https://www.rainforestapi.com) — free trial gives ~100 requests, enough for one full analysis.

### 2. Get a Claude API key
Sign up at [console.anthropic.com](https://console.anthropic.com).

### 3. Run the backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Run the frontend
```bash
cd frontend
npm install
npm start
```

Enter your ASIN, click "Add API keys", paste both keys, hit **Analyze Listing**.

---

## Deploy to production

### Backend → Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
cd backend
railway init
railway up
```

Copy your Railway backend URL (e.g. `https://review-analytics-backend.railway.app`).

### Frontend → Vercel
1. Update `frontend/src/App.js` — replace `/analyze/` with your Railway URL:
   ```js
   const res = await fetch('https://YOUR_BACKEND.railway.app/analyze/stream', {...})
   ```
2. Push to GitHub
3. Connect repo to [vercel.com](https://vercel.com) → Deploy

---

## Architecture

```
User inputs ASIN
    ↓
FastAPI Backend (/analyze/stream)
    ↓
Scraper (Rainforest API)
    ├── scrape_listing(asin) → title, price, BSR, reviews
    └── find_competitors(asin) → 9 competitor ASINs
    ↓
Analyzer (Claude API — claude-sonnet-4-20250514)
    └── 1000+ reviews → purchase criteria, scores, gaps
    ↓
Revenue Estimator (BSR → monthly sales formula)
    ↓
React Dashboard
    ├── Overview tab
    ├── Revenue table + bar chart
    ├── Purchase Criteria heatmap (click for detail)
    ├── Gaps & Strengths
    └── Market Insights + rankings
```

## APIs used
| API | Purpose | Docs |
|-----|---------|------|
| [Rainforest API](https://www.rainforestapi.com/docs) | Amazon data scraping | rainforestapi.com/docs |
| [Anthropic Claude](https://docs.anthropic.com) | Review analysis & insights | docs.anthropic.com |

## Revenue estimation methodology

Uses Jungle Scout's publicly documented BSR-to-monthly-sales lookup table:
- BSR #1 → ~5,000 sales/month
- BSR #100 → ~1,000 sales/month
- BSR #1,000 → ~300 sales/month
- etc.

Multiply estimated sales × listing price = estimated monthly revenue.
Confidence is `high` for BSR < 10K, `medium` up to 100K, `low` otherwise.

---

## If I had more time
- **Historical trends**: track BSR and review velocity weekly to spot momentum
- **Review authenticity scoring**: flag listings with suspicious review patterns (sudden spikes, unverified purchase ratios)
- **Keyword gap analysis**: cross-reference purchase criteria language with backend search term data
- **Email alerts**: notify sellers when a competitor's BSR drops significantly
- **Export to CSV/PDF**: one-click report for sending to brand managers
