---
name: bullmodel-api-router
description: Search live multi-provider LLM prices, estimate $1 token budgets with prefix caching, and configure Claude Code, Codex CLI, OpenCode, Cline, Roo Code, DeepSeek Harness, or OpenAI SDK to route through BullModel. Use when choosing a cost-effective or high-throughput model, comparing token costs, or wiring OpenAI/Anthropic compatible endpoints.
license: MIT
---

# BullModel API Router & Live Rate Assistant

Use this skill when a user wants to compare live LLM API costs, estimate how far a budget goes with prefix caching, or generate drop-in environment configs for coding agents.

## Capabilities

1. **Query live pricing & measured speed** across 220+ in-stock models without needing an API key (`https://www.bullmodel.com/assets/price-compare.json`).
2. **Estimate `$1` token capacity** for both uncached standard turns and `4:1:1` prefix-cached multi-turn coding sessions.
3. **Generate exact endpoint configs** (`https://api.bullmodel.com/v1` for OpenAI-compatible clients, `https://api.bullmodel.com` for Anthropic Messages clients).

## Quick Workflow

Run the zero-dependency lookup script shipped with this skill (`Node.js >= 18`):

```bash
# Find the cheapest DeepSeek / Claude / Codex / Qwen models
node scripts/check_rates.mjs --query deepseek --sort cheapest --limit 8

# Rank fastest throughput models
node scripts/check_rates.mjs --sort fastest --limit 8

# Print ready-to-paste client snippet
node scripts/check_rates.mjs --client claude-code --model claude-sonnet-5.5
node scripts/check_rates.mjs --client codex --model deepseek-v4.1-flash-1017
```

## Protocol Rules (Important)

- **Anthropic Messages clients (Claude Code)**: Set `ANTHROPIC_BASE_URL=https://api.bullmodel.com` (do **not** append `/v1`) and `ANTHROPIC_AUTH_TOKEN=sk-...`.
- **OpenAI-compatible clients (Codex CLI, OpenCode, Cline, Roo Code, Cursor, OpenAI SDK)**: Set `OPENAI_BASE_URL=https://api.bullmodel.com/v1` (must end with `/v1`).
- See `references/client-configs.md` for copy-paste configuration blocks across all supported tools.

## Resources

- Console & API keys: `https://www.bullmodel.com/console/sign-in?utm_source=skills&utm_medium=skill`
- Live pricing directory: `https://www.bullmodel.com/models/?utm_source=skills&utm_medium=skill`
- Developer documentation: `https://www.bullmodel.com/docs/?utm_source=skills&utm_medium=skill`
