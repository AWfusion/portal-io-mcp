#!/usr/bin/env node

const endpoint = process.env.PORTAL_IO_MCP_URL || "https://docs.portal.io/mcp";
const protocolVersion = process.env.MCP_PROTOCOL_VERSION || "2025-06-18";

async function mcpRequest(method, params = {}, id = 1) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Accept": "application/json, text/event-stream",
      "Content-Type": "application/json",
      "MCP-Protocol-Version": protocolVersion
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method,
      params
    })
  });

  const body = await response.text();
  if (!response.ok) {
    throw new Error(`${method} failed with HTTP ${response.status}: ${body}`);
  }

  return parseMcpResponse(body, method);
}

function parseMcpResponse(body, method) {
  const dataLines = body
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.replace(/^data:\s*/, "").trim())
    .filter(Boolean);

  const payloadText = dataLines.at(-1) || body.trim();
  const payload = JSON.parse(payloadText);

  if (payload.error) {
    throw new Error(`${method} returned MCP error: ${JSON.stringify(payload.error)}`);
  }

  return payload.result;
}

const initialize = await mcpRequest("initialize", {
  protocolVersion,
  capabilities: {},
  clientInfo: {
    name: "portal-io-mcp-verifier",
    version: "0.1.0"
  }
}, 1);

const tools = await mcpRequest("tools/list", {}, 2);
const resources = await mcpRequest("resources/list", {}, 3);

console.log("Portal.io MCP verification succeeded.");
console.log(`Endpoint: ${endpoint}`);
console.log(`Protocol: ${initialize.protocolVersion}`);
console.log(`Server: ${initialize.serverInfo?.name || "unknown"} ${initialize.serverInfo?.version || ""}`.trim());
console.log("Tools:");
for (const tool of tools.tools || []) {
  console.log(`- ${tool.name}`);
}
console.log("Resources:");
for (const resource of resources.resources || []) {
  console.log(`- ${resource.uri}`);
}
