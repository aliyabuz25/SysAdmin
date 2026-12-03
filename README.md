# OctoAdmin V5

**Universal, production-ready Admin Panel & CMS** designed to integrate cleanly into any web project (React, Vite, Next.js, Vue, or static HTML) in minutes — complete with enterprise security layers and an AI-ready integration playbook.

---

## Key Features

- **Full CMS Management:** Dynamic multi-language content, pages, navigation/footer links, cards, catalogs, modals, media uploads, and SEO metadata.
- **Enterprise Security Built-In** (`src/middleware/security.ts`):
  - **Helmet** HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `X-Powered-By` disabled)
  - **Brute-Force Protection** (5 failed attempts → 15-minute IP + user lockout with progressive delay)
  - **XSS Sanitization** (`xss` recursive payload cleaner)
  - **SQL Injection WAF Guard** + parameterized `better-sqlite3` queries
  - **bcrypt** password hashing & JWT session management
- **Zero-Hassle Deployment:** Standalone SQLite storage, automated backup/restore, optional Redis caching, and ready-to-use `Dockerfile`.
- **1-Command Integration:** Drop into any existing website with `scripts/integrate.sh`.
- **AI-Ready Playbook:** Includes `AI_INTEGRATION_GUIDE.md` so any AI coding agent can unpack a `site.zip` and wire 100% of the site into OctoAdmin V5 automatically.

---

## Quick Start

### Standalone
```bash
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:4320/octo-admin/`

### Integrate Into Any Website (1 Command)
```bash
bash scripts/integrate.sh /path/to/your-website
```

### Production Build & Docker
```bash
npm run build
node dist/server.js
```
Or with Docker:
```bash
docker build -t octoadmin-v5 .
docker run -p 4320:4320 -v $(pwd)/data:/app/data octoadmin-v5
```

---

## Documentation
- **[AI Integration Guide](./AI_INTEGRATION_GUIDE.md)** — Step-by-step protocol for AI agents to convert any `site.zip` into a 100% CMS-managed site.
- **[Environment Variables](./.env.example)** — Configuration reference (`PORT`, `JWT_SECRET`, `REDIS_URL`, `ADMIN_BASE_PATH`).

---

## License
MIT
