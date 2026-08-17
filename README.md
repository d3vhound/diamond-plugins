# Facetra agent plugins

Public agent plugins for connecting coding agents to Facetra's hosted MCP server and live collaborative canvas.

The repository contains one plugin, `facetra`, with:

- a remote Streamable HTTP MCP connection;
- a compact always-applied Cursor rule that keeps design reads on native MCP tools;
- a design-to-code skill for exact Share-Link implementation;
- a code-to-design skill for authorized editable canvas work;
- manifests for Cursor, Codex, and Claude Code.

## Test install

### Cursor

This repository is not yet listed in Cursor's public marketplace. For testing, clone it and link the plugin directory into Cursor's documented local plugin folder:

```sh
git clone https://github.com/d3vhound/facetra-plugins.git
ln -s "$(pwd)/facetra-plugins/plugins/facetra" ~/.cursor/plugins/local/facetra
```

Restart Cursor or run **Developer: Reload Window**, then verify the Facetra MCP and both skills appear. Until marketplace review is complete, do not use `/add-plugin facetra`; use this local test flow or Facetra's native MCP installer.

### Codex

Ask Codex's Plugin Creator:

```text
Install the Facetra plugin from https://github.com/d3vhound/facetra-plugins
```

### Claude Code

```sh
/plugin marketplace add d3vhound/facetra-plugins
/plugin install facetra@facetra
/reload-plugins
```

## Native MCP connection

Any Streamable HTTP client can connect directly to:

```text
https://app.facetra.design/mcp
```

Public Share-Link reads are anonymous. OAuth is requested only for restricted/private resources or authorized mutations.
Register the endpoint through the client's MCP configuration. Do not invoke it with hand-written HTTP or JSON-RPC.

## Development

```sh
npm test
```

Validation checks manifests, skills, the exact remote endpoint, and model-visible branding.
