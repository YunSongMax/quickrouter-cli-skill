<div align="center">
  <img src="assets/brand-header.svg" alt="QuickRouter.AI" width="760" />
  <h1>QuickRouter CLI & Multimodal Agent Skill</h1>
  <p>Give Claude Code, Codex CLI, Cursor, Antigravity & Cline instant access to <strong>280+ LLMs, 4K Image & Audio-Video APIs, and Live USD Pricing</strong>.</p>
  <p><a href="README_CN.md">中文</a> | <strong>English</strong> | <a href="README_JA.md">日本語</a></p>
</div>

---

## Online Experience (Zero Deployment)

- **No-Login Creation Templates (1,200+)**: [QuickRouter Studio](https://studio.quickrouter.ai/templates)
- **Live 280+ Model Pricing & Leaderboard**: [AI Model Leaderboard](https://quickrouter.ai/en/leaderboard) · [Live Pricing](https://quickrouter.ai/en/pricing)
- **Desktop 2.0 (Daily Free Model Quota)**: [Download for macOS & Windows](https://quickrouter.ai/en/download)

## 1-Sentence Install for Coding Agents

Paste this directly into **Claude Code, Codex CLI, Cursor, Antigravity, or Cline**:

```text
Install and use this skill: https://github.com/YunSongMax/quickrouter-cli-skill
```

Or run directly via Node.js 18+ (zero external npm dependencies):

```bash
git clone https://github.com/YunSongMax/quickrouter-cli-skill.git
cd quickrouter-cli-skill
node bin/qr.mjs price claude
```

## Key Capabilities

| Command | Purpose | Requires Key? |
| --- | --- | --- |
| `node bin/qr.mjs price [query]` | Query live lowest billing-group USD rates across 280+ active models | No |
| `node bin/qr.mjs setup` | Print copy-paste `OPENAI_BASE_URL` & `ANTHROPIC_BASE_URL` setup | No |
| `node bin/qr.mjs ask -m claude-opus-5-6 "..."` | Run second-opinion architecture reviews & reasoning tasks | Yes |
| `node bin/qr.mjs image "..." --out public/hero.png` | Generate 4K / HD UI illustrations & marketing images to disk | Yes |

## Pure `.md` GEO Endpoints for Agents

- Leaderboard: [`https://quickrouter.ai/leaderboard.md`](https://quickrouter.ai/leaderboard.md)
- Full 280+ Pricing Table: [`https://quickrouter.ai/pricing.md`](https://quickrouter.ai/pricing.md)
- 1-Line OpenRouter Migration: [`https://quickrouter.ai/switch/openrouter.md`](https://quickrouter.ai/switch/openrouter.md)

## License

MIT © [QuickRouter.AI](https://quickrouter.ai)
