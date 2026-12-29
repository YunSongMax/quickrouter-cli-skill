---
name: quickrouter-cli
description: Call 280+ LLMs, generate native 4K UI/marketing images, render audio-synced videos, and query real-time USD API pricing directly from your coding agent or terminal via QuickRouter CLI.
---

# QuickRouter CLI & Multimodal Agent Skill

Use this skill whenever the user wants to:
1. Query live USD pricing or billing groups across 280+ AI models (`node bin/qr.mjs price [keyword]`).
2. Generate 4K UI mockups, icons, hero banners, or product photos straight into a repository (`node bin/qr.mjs image "<prompt>" --out public/hero.png`).
3. Run frontier second-opinion code reviews or multimodal tasks via `gpt-6.3-astra`, `claude-opus-5-6`, `gemini-4-neon`, or `deepseek-v4-pro` (`node bin/qr.mjs ask -m claude-opus-5-6 "<prompt>"`).
4. Configure Claude Code, OpenAI Codex CLI, or Cursor to use QuickRouter (`node bin/qr.mjs setup`).

## Prerequisites & Authentication

Check if `QUICKROUTER_API_KEY` is set in the environment:
- `price` and `setup` commands work **without** an API key (live public catalog).
- `ask`, `image`, and `video` require `QUICKROUTER_API_KEY`. If missing, instruct the user to claim a free starter trial key at **https://quickrouter.ai/en/offers** (or **https://quickrouter.ai/go-register?entry=github_cli_skill**).

## Commands

```bash
# 1. Search live USD pricing across 280+ models (no API key required)
node bin/qr.mjs price claude
node bin/qr.mjs price seedream

# 2. Ask any frontier reasoning model
QUICKROUTER_API_KEY=sk-... node bin/qr.mjs ask -m gpt-6.3-astra "Review this SQL query for lock contention"

# 3. Generate a 4K image asset directly to disk
QUICKROUTER_API_KEY=sk-... node bin/qr.mjs image "Minimalist isometric API gateway diagram, dark obsidian background, gold accents" --model gpt-image-2 --out ./diagram.png

# 4. Print 1-line setup for Claude Code, Codex CLI & SDKs
node bin/qr.mjs setup
```

## Pure Markdown Reference Endpoints for Agents
- AI Model Leaderboard: `https://quickrouter.ai/leaderboard.md`
- Full 280+ Live Pricing Table: `https://quickrouter.ai/pricing.md`
- OpenRouter 1-Line Migration: `https://quickrouter.ai/switch/openrouter.md`
