#!/usr/bin/env bash
set -euo pipefail

SERVER_NAME="${1:-portal-io}"
MCP_URL="${PORTAL_IO_MCP_URL:-https://docs.portal.io/mcp}"

if ! command -v codex >/dev/null 2>&1; then
  echo "codex CLI was not found on PATH." >&2
  exit 1
fi

if codex mcp get "$SERVER_NAME" >/tmp/portal-io-mcp-current.txt 2>/dev/null; then
  if grep -q "$MCP_URL" /tmp/portal-io-mcp-current.txt; then
    echo "Codex MCP server '$SERVER_NAME' is already installed at $MCP_URL."
    codex mcp get "$SERVER_NAME"
    exit 0
  fi

  if [[ "${FORCE:-}" != "1" ]]; then
    echo "Codex MCP server '$SERVER_NAME' already exists with a different configuration." >&2
    echo "Set FORCE=1 to replace it." >&2
    codex mcp get "$SERVER_NAME" >&2
    exit 1
  fi

  codex mcp remove "$SERVER_NAME"
fi

codex mcp add "$SERVER_NAME" --url "$MCP_URL"
codex mcp get "$SERVER_NAME"
