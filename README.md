# Portal.io MCP Setup

Portable setup and verification notes for the Portal.io documentation MCP server.

The Portal.io MCP endpoint connects MCP-aware AI tools to the live Portal.io API documentation.
It is a remote streamable HTTP MCP server and does not require authentication.

## Endpoint

```text
https://docs.portal.io/mcp
```

## Codex Setup

Install globally for Codex:

```sh
./scripts/install-codex-portal-mcp.sh
```

Or run the command directly:

```sh
codex mcp add portal-io --url https://docs.portal.io/mcp
```

Confirm Codex sees it:

```sh
codex mcp get portal-io
codex mcp list
```

If Codex was already open, start a new chat or restart the app so the active session reloads MCP configuration.

## Verify

Run a live MCP initialize, tools/list, and resources/list check:

```sh
npm run verify
```

Expected verified server details from this build:

- Server name: `Portal.io API`
- Server version: `1.0.0`
- Protocol version: `2025-06-18`
- Tools:
  - `search_portal_io_api`
  - `query_docs_filesystem_portal_io_api`
  - `submit_feedback`
- Resource:
  - `mintlify://skills/portal`

## Other AI Tools

Use this MCP URL wherever the tool asks for a custom MCP connector URL:

```text
https://docs.portal.io/mcp
```

Cursor example:

```json
{
  "mcpServers": {
    "Portal.io": {
      "url": "https://docs.portal.io/mcp"
    }
  }
}
```

VS Code example:

```json
{
  "servers": {
    "Portal.io": {
      "type": "http",
      "url": "https://docs.portal.io/mcp"
    }
  }
}
```

Claude Code example:

```sh
claude mcp add --transport http portal-io https://docs.portal.io/mcp
```

## Source

- Portal.io docs: https://docs.portal.io/ai-tools
- MCP endpoint: https://docs.portal.io/mcp
