#!/usr/bin/env bash
set -euo pipefail

# OctoAdmin V5 — 1-Command Website Integration Script
# Usage: bash "/Users/ali_new/Desktop/OctoAdmin V5/scripts/integrate.sh" /path/to/target-project

TEMPLATE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="${1:-}"

if [[ -z "$TARGET_DIR" ]]; then
  echo "Kullanım: bash \"$TEMPLATE_DIR/scripts/integrate.sh\" /hedef/proje/klasoru"
  exit 1
fi

DEST="$TARGET_DIR/admin"
echo "==> OctoAdmin V5 entegre ediliyor: $DEST"
mkdir -p "$DEST"

rsync -a \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='data' \
  --exclude='uploads' \
  --exclude='.env' \
  "$TEMPLATE_DIR/" "$DEST/"

if [[ ! -f "$DEST/.env" ]]; then
  SECRET=$(node -e 'console.log(require("crypto").randomBytes(32).toString("hex"))')
  sed "s|change-this-to-a-strong-random-64-char-secret|$SECRET|g" "$DEST/.env.example" > "$DEST/.env"
  echo "✓ .env dosyası güçlü rastgele JWT_SECRET ile oluşturuldu."
fi

echo "==> Bağımlılıklar kuruluyor..."
(cd "$DEST" && npm install --no-audit --no-fund)

echo ""
echo "✓ OctoAdmin V5 başarıyla entegre edildi!"
echo "  Başlatmak için: cd \"$DEST\" && npm run dev"
echo "  Admin Panel:    http://localhost:4320/octo-admin/"
