# OctoAdmin V5

Universal, security-hardened Admin Panel & CMS built with React, TypeScript, Express, and SQLite. Drop it into any website in one command.

![Version](https://img.shields.io/badge/version-5.0.0-0f3156)
![Node](https://img.shields.io/badge/node-%3E%3D20-00b58d)
![License](https://img.shields.io/badge/license-MIT-slate)

---

## Core Capabilities

- **Full-Site CMS** — Multi-language content, dynamic pages, navigation/footer links, catalogs, forms, media library, and SEO.
- **Security Suite** — Helmet headers, brute-force lockout (5 attempts / 15 min), XSS sanitization, SQLi WAF guard, bcrypt, and JWT auth.
- **Turnkey Storage** — Zero-config SQLite with automated backup/restore and optional Redis caching.
- **AI-Ready** — Includes an AI playbook ([`docs/AI_INTEGRATION_GUIDE.md`](./docs/AI_INTEGRATION_GUIDE.md)) to turn any `site.zip` into a 100% CMS-managed site.

---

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

Docker:

```bash
docker build -t octoadmin-v5 .
docker run -p 4320:4320 -v $(pwd)/data:/app/data octoadmin-v5
```

---

## Project Structure

```text
OctoAdmin/
├── docs/
│   └── AI_INTEGRATION_GUIDE.md   # AI auto-integration protocol
├── migrations/                   # SQLite schema migrations
├── scripts/
│   └── integrate.sh              # 1-command website integration script
├── src/
│   ├── client/                   # React + Vite Admin UI
│   ├── middleware/
│   │   └── security.ts           # Helmet, XSS, SQLi WAF, Brute-Force
│   ├── db.ts                     # SQLite persistence layer
│   ├── jwt.ts                    # JWT session utilities
│   ├── server.ts                 # Express API & static host
│   └── sqlite-backup.ts          # Automated backup manager
├── Dockerfile
├── .env.example
└── package.json
```

---

## License

[MIT](./LICENSE)
