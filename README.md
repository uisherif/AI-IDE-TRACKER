# AI IDE & Coding Agent Tracker

A real-time dashboard tracking key metrics of leading AI-powered IDEs and coding agents with **automated daily updates**.

![Modern Tech Design](https://img.shields.io/badge/Design-Modern-blue) ![Auto Updates](https://img.shields.io/badge/Updates-Automated-success) ![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue)

**🌐 Live Site:** https://uisherif.github.io/AI-IDE-TRACKER/

## 🎯 Features

- **📊 Live Dashboard** - Track funding, users, valuations, and market trends
- **🤖 Automated Updates** - Daily data refresh at 2 AM with news source parsing
- **📈 Interactive Charts** - Visualize growth trends across multiple metrics
- **💻 Developer-Focused Design** - Clean blue/purple tech aesthetic
- **⚡ Real-time** - Data updates reflected immediately
- **🔍 Smart Parsing** - Extracts metrics from news articles automatically
- **🔒 Secure API** - API key authentication and CORS protection

## 🚀 Tracked Products

- **Claude Code** (Anthropic) - $7.3B raised, 500K+ users, $18B valuation
- **Cursor** (Anysphere) - $108M raised, 2M+ users, $2.5B valuation
- **GitHub Copilot** (Microsoft) - 5M+ users, $300M revenue
- **Replit Agent** (Replit) - $238M raised, 30M+ users, $1.16B valuation
- **Windsurf** (Codeium) - $90M raised, 1M+ users, $500M valuation
- **v0** (Vercel) - $313M raised, 500K+ users, $2.5B valuation

## 📊 Tracked Metrics

- Total funding raised (parent company)
- Latest funding round details
- Estimated active users
- Company valuation
- Employee headcount
- Revenue (when available)
- Historical growth trends
- Pricing models

## 🏗️ Project Structure

```
ai-ide-tracker/
├── packages/
│   ├── api/          # Express API with automated updates
│   ├── web/          # React/Vite dashboard
│   └── shared/       # Shared TypeScript types
├── data/
│   ├── startups.json           # Main product data
│   ├── historical-data.json    # Time-series data
│   └── pending-updates.json    # Updates awaiting review
├── docs/             # Documentation
├── .claude/          # Claude Code skills
└── scripts/          # Build and deployment scripts
```

## 🛠️ Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- Recharts (data visualization)
- DM Sans & Space Mono (typography)

**Backend:**
- Node.js + Express
- TypeScript
- node-cron (scheduled jobs)
- JSON file storage (easily upgradeable to DB)

**Design:**
- Developer-focused aesthetic
- Clean white backgrounds
- Blue/purple tech accents
- Functional minimalism

**Deployment:**
- GitHub Pages (frontend)
- Railway (backend API - optional)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Local Development

```bash
# Install dependencies
npm install

# Build shared package first (required!)
cd packages/shared && npm run build && cd ../..

# Start both API and web server
npm run dev

# API: http://localhost:3001
# Web: http://localhost:3000
```

### Build for Production

```bash
# Build shared package
cd packages/shared && npm run build

# Generate static data for GitHub Pages
node scripts/generate-static-data.js

# Build web app
cd packages/web && npm run build
```

## 🔒 Security

Admin endpoints are protected with API key authentication. See [docs/SECURITY.md](docs/SECURITY.md) for:
- Generating secure API keys
- Setting up authentication
- CORS configuration
- Production deployment checklist

## 🌐 Deployment

### Frontend (GitHub Pages)

The frontend is automatically deployed to GitHub Pages via GitHub Actions:

1. Push to main branch
2. GitHub Actions builds and deploys automatically
3. Site live at: https://uisherif.github.io/AI-IDE-TRACKER/

The app works as a static site with fallback to JSON data files when the API is unavailable.

### Backend API (Optional)

For live updates and admin features, deploy the backend to Railway, Render, or similar:

```bash
cd packages/api
# Set environment variables:
# - NODE_ENV=production
# - ADMIN_API_KEY=your_secret_key
# - CORS_ORIGIN=https://uisherif.github.io
# Deploy via platform CLI or GitHub integration
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for comprehensive deployment guide.

## 🤖 Automated Updates

The tracker includes an intelligent data refresh system:

### How It Works

1. **Daily Execution** - Cron job runs at 2 AM (configurable)
2. **News Search** - Queries news APIs for each product
3. **Data Extraction** - Parses articles for funding, users, valuation
4. **Validation** - Filters for reasonable changes and confidence
5. **Manual Review** - All updates require approval
6. **Apply Changes** - Approved updates modify startup data

### API Endpoints

```bash
POST /api/updates/refresh       # Trigger manual refresh
GET  /api/updates/pending       # View pending updates
POST /api/updates/:id/approve   # Approve update
POST /api/updates/:id/reject    # Reject update
```

### Data Sources

- NewsAPI (100 requests/day free)
- TechCrunch, VentureBeat, etc.
- Company blogs and announcements
- Manual research and verification

See [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md) for full documentation.

## 📁 Data Format

### Product Entry

```json
{
  "id": "claude-code",
  "name": "Claude Code",
  "website": "https://claude.com/claude-code",
  "description": "...",
  "founded": 2024,
  "company": "Anthropic",
  "headquarters": "San Francisco, CA",
  "metrics": {
    "totalFunding": 7300000000,
    "lastFundingRound": {
      "amount": 4000000000,
      "type": "Series D",
      "date": "2024-05"
    },
    "estimatedUsers": 500000,
    "employeeCount": 500,
    "valuation": 18000000000,
    "revenue": 1000000000,
    "pricing": "Claude Pro: $20/month, Team: $30/user/month"
  },
  "founders": ["Dario Amodei", "Daniela Amodei"],
  "keyFeatures": [...],
  "lastUpdated": "2025-11-24"
}
```

## 🎨 Design System

### Colors

```css
--primary-blue: #0066FF      /* Primary brand */
--purple-accent: #8B5CF6     /* AI/tech accent */
--white: #FFFFFF             /* Clean backgrounds */
--off-white: #F8F8F8         /* Subtle backgrounds */
--mid-gray: #999999          /* Secondary text */
--dark-gray: #333333         /* Primary text */
```

### Typography

- **DM Sans** (300/400/700) - Headings and body text
- **Space Mono** (400/700) - Technical/data display

### Principles

- Developer-focused design
- Generous white space
- Blue/purple for tech/AI theme
- Functional minimalism
- Clean, not cluttered

## 📈 Future Enhancements

- [ ] PostgreSQL database migration
- [ ] Real-time WebSocket updates
- [ ] Email notifications for new data
- [ ] Advanced filtering and search
- [ ] Dark mode
- [ ] Feature comparison matrix
- [ ] Performance benchmarks
- [ ] Mobile app
- [ ] Market share tracking

## 🤝 Contributing

Suggestions and contributions are welcome!

1. Fork the repo
2. Create feature branch
3. Make your changes
4. Submit pull request

## 📄 License

MIT License - feel free to use for your own tracking needs!

## 🙏 Acknowledgments

- Data sourced from public announcements and news
- Design inspired by modern developer tools
- Built with Claude Code

---

**Live Site**: https://uisherif.github.io/AI-IDE-TRACKER/

**Questions?** See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for detailed guides.
