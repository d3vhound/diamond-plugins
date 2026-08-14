---
name: code-to-design
description: Create or update editable Diamond designs from an existing codebase, running UI, component library, tokens, content, or implementation reference. Use when a user asks to design in Diamond, sync code into a Diamond canvas, turn code into editable layers, or update an authorized Diamond file from project context.
---

# Diamond code to design

Use Diamond's authenticated native MCP connection for canvas writes. Public Share Links are read-only; if the target is public-only, explain that mutation requires authorized file access rather than attempting to bypass it.

## Workflow

1. Call `get_guide({ topic: "diamond-mcp-instructions" })` and open the exact authorized file target.
2. Inspect the codebase's components, tokens, typography, assets, layout primitives, responsive behavior, and interaction states. Prefer shipped sources over guesses.
3. Read the existing Diamond page and target nodes with `get_tree_summary`, `get_computed_styles`, `get_tokens`, and `get_screenshot` before mutating them.
4. Plan the smallest coherent change. Preserve unrelated pages, frames, layers, comments, and collaborators.
5. Use Diamond's semantic mutation tools such as `create_artboard`, `write_html`, `set_text_content`, `update_styles`, `duplicate_nodes`, `move_nodes`, and token tools as appropriate. Keep generated content editable.
6. Use exact project assets and intentional image media. Do not replace real graphics with placeholders or flattened approximations.
7. Capture and inspect `get_screenshot` after meaningful changes. Iterate until the result matches the source code's hierarchy, proportions, typography, states, and design system.
8. Call `finish_working_on_nodes` for the exact touched nodes when work is complete.

## Collaboration and availability

Never change the human's selection, active tab, or camera. Mutations must use the authorized file or session target and remain visible through normal collaboration. If Diamond reports that a live mutation runtime is unavailable, ask the user to open a signed-in Diamond editor for that write phase; do not claim that read-only public access permits writes.

## Boundaries

- Do not mutate through an anonymous public Share capability.
- Do not replace the user's whole file when a targeted edit is sufficient.
- Do not flatten reusable components, tokens, text, or vectors into a screenshot.
- Do not finish without inspecting a real rendered result.
