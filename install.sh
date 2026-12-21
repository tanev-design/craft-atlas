#!/usr/bin/env bash
set -euo pipefail
SRC="$(cd "$(dirname "$0")" && pwd)/skills/plinta"
TARGETS=(
  "$HOME/.gemini/config/skills/plinta"
  "$HOME/.claude/skills/plinta"
  "$HOME/.cursor/skills/plinta"
  "$HOME/.codex/skills/plinta"
  "$HOME/.agents/skills/plinta"
)
echo "Installing Plinta skill from $SRC ..."
for dir in "${TARGETS[@]}"; do
  mkdir -p "$(dirname "$dir")"
  rm -rf "$dir"
  cp -R "$SRC" "$dir"
  echo "  -> Installed: $dir"
done
echo "Done! Plinta is active across Antigravity, Claude Code, Cursor, Codex, and Agent Skills."
