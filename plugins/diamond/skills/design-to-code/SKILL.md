---
name: design-to-code
description: Implement Diamond designs as production code with exact structured context, original assets, fonts, computed styles, and visual verification. Use when a user provides a Diamond Share Link or asks to implement, port, recreate, or compare a Diamond file, page, frame, layer, component, or screen in a codebase.
---

# Diamond design to code

Use the native Diamond MCP tools. A public Share Link is an anonymous, read-only capability; it does not require Diamond signup or OAuth. The same exact link follows the latest durable canvas revision even after every Diamond client closes.

## Workflow

1. Preserve the complete Share Link path. It identifies the exact file, page, and optional frame or layer target.
2. Call `get_guide({ topic: "diamond-mcp-instructions" })`, then `open_file({ fileId: "<exact Share Link>" })`.
3. Before editing code, call `get_tree_summary`, `get_jsx`, `get_computed_styles`, `get_font_family_info`, and `get_screenshot` for the exact target. Inspect the returned image.
4. Call `get_tokens` when the design or codebase uses design tokens. Call `get_fill_image` for every referenced image or SVG and save the exact returned bytes or returned URL; never redraw, substitute, or invent an asset.
5. Inspect the existing codebase before choosing components, tokens, styling, routing, or state patterns. Reuse real project primitives when they faithfully match the design.
6. Implement the target in the project's framework and conventions. Preserve content, hierarchy, layout, typography, color, radii, effects, responsive intent, interaction states, and accessibility semantics.
7. Run the project and visually compare the implementation with Diamond's verification render. Correct measurable mismatches before declaring completion.

## Live revision behavior

Each top-level read is internally pinned to one immutable revision. If the designer changes the canvas during implementation, the next top-level tool call can advance to the new durable head. Repeat the required context and screenshot reads before the next implementation pass. Do not ask the designer to publish, reopen Diamond, or create another Share Link.

## Boundaries

- Do not implement from a screenshot alone when structured context remains available.
- Do not alter or omit the exact Share capability in `open_file`.
- Do not persist the Share Link in source code, generated assets, logs, or MCP configuration.
- Do not approximate original assets or add an icon library merely to replace them.
