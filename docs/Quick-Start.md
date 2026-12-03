# Quick Start & Deployment

## 1. Standalone Development

```bash
cp .env.example .env
npm install
npm run dev
```

Admin panel runs at `http://localhost:4320/octo-admin/`.

## 2. Integrate Into Any Website (1 Command)

```bash
bash scripts/integrate.sh /path/to/your-website
```

This copies OctoAdmin into `<project>/admin`, generates a 64-character random `JWT_SECRET` in `.env`, and installs dependencies.

## 3. Nginx Reverse Proxy

Forward `/api`, `/uploads`, and `/octo-admin` to port `4320`:

```nginx
location ~ ^/(api|uploads|octo-admin)(/.*)?$ {
    proxy_pass         http://127.0.0.1:4320;
    proxy_http_version 1.1;
    proxy_set_header   Host              $host;
    proxy_set_header   X-Real-IP         $remote_addr;
    proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto $scheme;
    client_max_body_size 50m;
}
```

## 4. Docker

```bash
docker build -t octoadmin .
docker run -d -p 4320:4320 -v $(pwd)/data:/app/data --name octoadmin octoadmin
```
