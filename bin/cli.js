#!/usr/bin/env node

// MCP bridge for API Territoire
// Connects to the remote MCP endpoint via mcp-remote

const { spawn } = require("child_process");

const MCP_URL = "https://mcp.api-territoire.fr";

const args = [
  require.resolve("mcp-remote/dist/stdio.js"),
  MCP_URL,
];

// Forward API_KEY as header if set
if (process.env.API_KEY) {
  args.push("--header", `x-api-key:${process.env.API_KEY}`);
}

const child = spawn(process.execPath, args, {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));
