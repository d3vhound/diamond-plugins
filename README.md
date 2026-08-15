# Diamond agent plugins

Public test plugins for connecting coding agents to Diamond's hosted MCP server and live collaborative canvas.

The repository contains one plugin, `diamond`, with:

- a remote Streamable HTTP MCP connection;
- a compact always-applied Cursor rule that keeps design reads on native MCP tools;
- a design-to-code skill for exact Share-Link implementation;
- a code-to-design skill for authorized editable canvas work;
- manifests for Cursor, Codex, and Claude Code.

## Test install

### Cursor

This repository is not yet listed in Cursor's public marketplace. For testing, clone it and link the plugin directory into Cursor's documented local plugin folder:

```sh
git clone https://github.com/d3vhound/diamond-plugins.git
ln -s "$(pwd)/diamond-plugins/plugins/diamond" ~/.cursor/plugins/local/diamond
```

Restart Cursor or run **Developer: Reload Window**, then verify the Diamond MCP and both skills appear. Until marketplace review is complete, do not use `/add-plugin diamond`; use this local test flow or Diamond's native MCP installer.

### Codex

Ask Codex's Plugin Creator:

```text
Install the Diamond plugin from https://github.com/d3vhound/diamond-plugins
```

### Claude Code

```sh
/plugin marketplace add d3vhound/diamond-plugins
/plugin install diamond@diamond
/reload-plugins
```

## Native MCP connection

Any Streamable HTTP client can connect directly to:

```text
https://diamond-api.devion-villegas.workers.dev/mcp
```

Public Share-Link reads are anonymous. OAuth is requested only for restricted/private resources or authorized mutations.
Register the endpoint through the client's MCP configuration. Do not invoke it with hand-written HTTP or JSON-RPC.

## Development

```sh
npm test
```

Validation checks manifests, skills, the exact remote endpoint, and model-visible branding.
