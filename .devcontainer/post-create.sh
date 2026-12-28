#!/usr/bin/env bash
# Runs once after the dev container is created.
set -euo pipefail

cd "$(dirname "$0")/.."

# Named volumes (and their parents) may be created owned by root.
for dir in node_modules "$HOME/.local" "$HOME/.local/share" "$HOME/.local/share/pnpm" "$HOME/.cache" \
  "$HOME/.cache/ms-playwright"; do
  if [[ -d "$dir" && ! -w "$dir" ]]; then
    sudo chown -R "$(id -u):$(id -g)" "$dir"
  fi
done

git config --global --add safe.directory "$(pwd)" || true

if gh auth status >/dev/null 2>&1; then
  gh auth setup-git || true
fi

echo "==> pnpm, in the version of package.json"
npm install --global "pnpm@$(node -p 'require("./package.json").packageManager.split("@")[1]')"

echo "==> packages"
pnpm install --frozen-lockfile

echo "==> Chromium, Firefox and WebKit with their system libraries"
pnpm exec playwright install --with-deps

echo "==> done: pnpm check, pnpm build-keycloak-theme, pnpm test:e2e"
