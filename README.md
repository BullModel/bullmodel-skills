# BullModel Agent Skills (`bullmodel-skills`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-black.svg)](skills/bullmodel-api-router/SKILL.md)

![BullModel Unified AI Gateway — 240+ Models, One API](https://www.bullmodel.com/share.jpg)

Official **Agent Skills** pack for **Claude Code**, **Codex CLI**, **Cursor**, **OpenCode**, **Windsurf**, and **Antigravity**. Gives your coding agent real-time multi-provider model pricing lookup, `$1` prefix-cached budget simulation, and verified 1-line client configuration templates for [BullModel](https://www.bullmodel.com/?utm_source=skills&utm_medium=readme).

---

## Quick Install

### Using Vercel Skills CLI (`skills.sh`)

```bash
npx skills add BullModel/bullmodel-skills
```

### Using GitHub CLI (`gh skill`)

```bash
gh skill install BullModel/bullmodel-skills bullmodel-api-router
```

---

## Included Skills

| Skill | Trigger & Capabilities |
| --- | --- |
| [`bullmodel-api-router`](skills/bullmodel-api-router/SKILL.md) | Query 220+ live models by cost or throughput (`tok/s`), estimate `$1` token capacity with `4:1:1` prefix caching, and emit verified configs for Claude Code, Codex CLI, OpenCode, Cline, Roo Code, DeepSeek Harness, and Python OpenAI SDK. |

### Zero-Dependency Helper CLI

```bash
node skills/bullmodel-api-router/scripts/check_rates.mjs --query deepseek --sort cheapest --limit 8
node skills/bullmodel-api-router/scripts/check_rates.mjs --client claude-code --model claude-sonnet-5.5
```

---

## Security & Privacy

- **Zero API Key Required**: Querying rates and generating setup snippets operates read-only against BullModel's public pricing feed (`https://www.bullmodel.com/assets/price-compare.json`).
- **Zero Telemetry & Zero Dependencies**: Built strictly with standard Node.js `fetch`.

---

## Ecosystem Links

- **Live Model Directory**: [bullmodel.com/models](https://www.bullmodel.com/models/?utm_source=skills&utm_medium=github)
- **VS Code / Cursor Extension (OpenVSX)**: [BullModel API Hub](https://open-vsx.org/extension/BullModel/bullmodel-gateway)
- **MCP Server (Glama Verified)**: [BullModel/bullmodel-mcp](https://github.com/BullModel/bullmodel-mcp)
- **Discord (`$1` Trial Code)**: [discord.gg/7Ga5FXStjb](https://discord.gg/7Ga5FXStjb)
