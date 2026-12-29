#!/usr/bin/env node
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const cmd = args[0] || "help";
const apiKey = process.env.QUICKROUTER_API_KEY || "";
const baseUrl = (process.env.QUICKROUTER_BASE_URL || "https://api.quickrouter.ai/v1").replace(/\/+$/, "");

function flag(name, fallback) {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

async function cmdPrice() {
  const query = (args[1] || "").toLowerCase();
  const res = await fetch("https://quickrouter.ai/api/model-pricing");
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching live pricing`);
  const data = await res.json();
  const items = (data.catalog || []).filter((m) =>
    !query || `${m.id} ${m.name || ""} ${m.provider || ""}`.toLowerCase().includes(query)
  );
  console.log(`QuickRouter Live Catalog (${data.pricedAt}) — Matched ${items.length} models:\n`);
  for (const m of items.slice(0, 25)) {
    const g = [...(m.groups || [])].sort((a, b) => (a.perCallUsd ?? a.inputUsd) - (b.perCallUsd ?? b.inputUsd))[0];
    if (!g) continue;
    const rate = g.perCallUsd != null
      ? `USD ${g.perCallUsd} / ${g.unit || "call"}`
      : `USD ${g.inputUsd} in / USD ${g.outputUsd} out per 1M tokens`;
    console.log(`- ${m.id.padEnd(30)} | ${String(m.provider).padEnd(12)} | [${g.group}] ${rate}`);
  }
  console.log("\nFull leaderboard & pricing: https://quickrouter.ai/en/leaderboard | https://quickrouter.ai/en/pricing");
}

async function cmdAsk() {
  if (!apiKey) throw new Error("Missing QUICKROUTER_API_KEY. Claim free starter trial credit: https://quickrouter.ai/en/offers");
  const model = flag("-m", flag("--model", "gpt-6.3-astra"));
  const prompt = args.slice(1).filter((x, i, arr) => x !== "-m" && x !== "--model" && arr[i - 1] !== "-m" && arr[i - 1] !== "--model").join(" ");
  if (!prompt) throw new Error('Usage: qr ask -m gpt-6.3-astra "Your prompt"');
  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }] }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(json));
  console.log(json.choices?.[0]?.message?.content || JSON.stringify(json, null, 2));
}

async function cmdImage() {
  if (!apiKey) throw new Error("Missing QUICKROUTER_API_KEY. Claim free starter trial credit: https://quickrouter.ai/en/offers");
  const model = flag("--model", "gpt-image-2");
  const out = flag("--out", "");
  const size = flag("--size", "1024x1024");
  const prompt = args[1];
  if (!prompt || prompt.startsWith("-")) throw new Error('Usage: qr image "Prompt" [--model doubao-seedream-5-5-261028] [--out out.png]');
  const res = await fetch(`${baseUrl}/images/generations`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, prompt, size, n: 1 }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(json));
  const item = json.data?.[0];
  if (out && item?.b64_json) {
    writeFileSync(out, Buffer.from(item.b64_json, "base64"));
    console.log(`Saved image to ${out}`);
  } else if (out && item?.url) {
    const imgRes = await fetch(item.url);
    writeFileSync(out, Buffer.from(await imgRes.arrayBuffer()));
    console.log(`Downloaded image to ${out}`);
  } else {
    console.log(JSON.stringify(json, null, 2));
  }
}

function cmdSetup() {
  console.log(`# QuickRouter.AI — 1-Line Agent & SDK Setup
# Get API Key & Starter Trial Credit: https://quickrouter.ai/en/offers

# 1. OpenAI SDK / Codex CLI / Cursor
export OPENAI_BASE_URL="https://api.quickrouter.ai/v1"
export OPENAI_API_KEY="sk-your-quickrouter-key"

# 2. Claude Code (Native Anthropic Messages + Prompt Caching)
export ANTHROPIC_BASE_URL="https://api.quickrouter.ai"
export ANTHROPIC_AUTH_TOKEN="sk-your-quickrouter-key"

# 3. Desktop 2.0 (Built-in limited-time free models with daily free quota)
# Download: https://quickrouter.ai/en/download`);
}

(async () => {
  if (cmd === "price") return await cmdPrice();
  if (cmd === "ask") return await cmdAsk();
  if (cmd === "image") return await cmdImage();
  if (cmd === "setup") return cmdSetup();
  console.log(`QuickRouter CLI Skill (qr)
Commands:
  qr price [keyword]                 Query live 280+ model USD pricing (no key needed)
  qr ask -m <model> "<prompt>"       Run chat/reasoning completion via QuickRouter
  qr image "<prompt>" --out a.png    Generate 4K / HD image asset into your workspace
  qr setup                           Print 1-line Claude Code, Codex & SDK config`);
})().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
