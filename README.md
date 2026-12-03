# OctoAdmin

A self-hosted, security-hardened CMS and admin panel built with React, TypeScript, Express, and SQLite. Designed to drop into any web project with minimal configuration.

## Overview

- **Full-Site CMS** — Multi-language content, dynamic pages, navigation and footer links, catalogs, forms, media uploads, and SEO metadata.
- **Security** — Helmet headers, brute-force lockout, recursive XSS sanitization, SQL injection WAF guard, bcrypt hashing, and JWT sessions (`src/middleware/security.ts`).
- **Storage** — Standalone SQLite with automated backup/restore and optional Redis caching.
- **AI Integration** — Standardized protocol in [`docs/AI_INTEGRATION_GUIDE.md`](./docs/AI_INTEGRATION_GUIDE.md) for wiring any frontend archive (`site.zip`) to the CMS.

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

Integrate into an existing project:

```bash
bash scripts/integrate.sh /path/to/your-website
```

Run with Docker:

```bash
docker build -t octoadmin .
docker run -p 4320:4320 -v $(pwd)/data:/app/data octoadmin
```

## Structure

```text
├── docs/
│   └── AI_INTEGRATION_GUIDE.md
├── migrations/
├── scripts/
│   └── integrate.sh
├── src/
│   ├── client/              # React + Vite admin UI
│   ├── middleware/
│   │   └── security.ts      # Helmet, XSS, SQLi WAF, brute-force guard
│   ├── db.ts
│   ├── jwt.ts
│   ├── server.ts
│   └── sqlite-backup.ts
├── Dockerfile
├── .env.example
└── package.json
```

## Documentation

- [Quick Start & Deployment](./docs/Quick-Start.md)
- [AI Integration Guide](./docs/AI_INTEGRATION_GUIDE.md)
- [Security Architecture](./docs/Security.md)
- [API Reference](./docs/API-Reference.md)

## License

[MIT](./LICENSE)
