# Build Info

## Package

- Name: `portal-io-mcp`
- Setup packet version: `0.1.0`
- Build date: `2026-07-08`
- Owner: `AWfusion`

## Verified Endpoint

- URL: `https://docs.portal.io/mcp`
- Transport: streamable HTTP
- Authentication: none
- Protocol version: `2025-06-18`
- Server name: `Portal.io API`
- Server version: `1.0.0`

## Verified Capabilities

- `tools/list`: success
- `resources/list`: success

Tools:

- `search_portal_io_api`
- `query_docs_filesystem_portal_io_api`
- `submit_feedback`

Resources:

- `mintlify://skills/portal`

## Local Codex Install Proof

Installed globally on Andrew's Mac with:

```sh
codex mcp add portal-io --url https://docs.portal.io/mcp
```

Confirmed with:

```sh
codex mcp get portal-io
codex mcp list
```
