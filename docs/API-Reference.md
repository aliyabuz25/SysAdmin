# API Reference

All protected endpoints require `Authorization: Bearer <token>`.

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Authenticate with `{ username, password }` → returns JWT |
| `GET` | `/api/auth/me` | Return current authenticated user |
| `POST` | `/api/auth/logout` | Invalidate current session |

## Admin Users

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin-users` | List admin accounts (auth required) |
| `POST` | `/api/admin-users` | Create admin user (auth required) |
| `PATCH` | `/api/admin-users/:id` | Update user or password (hashes with bcrypt, revokes active sessions) |
| `DELETE` | `/api/admin-users/:id` | Delete non-root admin user |

## Site Content & Media

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/site/content` | Fetch full CMS JSON tree (public) |
| `PUT` | `/api/site/content` | Save CMS JSON tree (auth required) |
| `GET` | `/api/site/strings` | Fetch multi-language UI strings (public) |
| `PUT` | `/api/site/strings` | Save multi-language UI strings (auth required) |
| `POST` | `/api/site/upload` | Upload image/media file (auth required) |

## System

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check (`status`, `uptime`, `redis`) |
