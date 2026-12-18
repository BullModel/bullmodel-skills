#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
function getArg(name, def = "") {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : def;
}

const query = getArg("query").toLowerCase();
const sort = getArg("sort", "cheapest");
const limit = Math.min(Math.max(1, Number(getArg("limit", "10")) || 10), 50);
const budget = Math.max(0.01, Number(getArg("budget", "1")) || 1);
const client = getArg("client");
const modelArg = getArg("model");

if (client) {
  const c = client.toLowerCase();
  const mid = modelArg || (c === "claude-code" ? "claude-sonnet-5.5" : "deepseek-v4.1-flash-1017");
  if (c === "claude-code") {
    console.log(`export ANTHROPIC_BASE_URL="https://api.bullmodel.com"\nexport ANTHROPIC_AUTH_TOKEN="sk-your-bullmodel-key"\nexport ANTHROPIC_MODEL="${mid}"\nclaude`);
  } else if (c === "cline" || c === "roo-code") {
    console.log(`API Provider: OpenAI Compatible\nBase URL: https://api.bullmodel.com/v1\nAPI Key: sk-your-bullmodel-key\nModel ID: ${mid}`);
  } else if (c === "python") {
    console.log(`from openai import OpenAI\nclient = OpenAI(base_url="https://api.bullmodel.com/v1", api_key="sk-your-bullmodel-key")\nprint(client.chat.completions.create(model="${mid}", messages=[{"role":"user","content":"Hi"}]).choices[0].message.content)`);
  } else {
    console.log(`export OPENAI_BASE_URL="https://api.bullmodel.com/v1"\nexport OPENAI_API_KEY="sk-your-bullmodel-key"\n# Model: ${mid}`);
  }
  process.exit(0);
}

let source = "live";
let list = [];
try {
  const res = await fetch(`https://www.bullmodel.com/assets/price-compare.json?t=${Date.now()}`, {
    headers: { "User-Agent": "bullmodel-skill/1.0.0" },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  list = (data.models || []).filter(
    (m) => m && m.id && m.inStock !== false && (Number(m.ourIn || 0) > 0 || Number(m.ourOut || 0) > 0)
  );
} catch {
  source = "snapshot";
  const snap = JSON.parse(fs.readFileSync(path.join(__dirname, "snapshot.json"), "utf8"));
  list = snap.map((m) => ({
    id: m.id,
    prov: m.prov,
    ourIn: m.in,
    ourOut: m.out,
    cacheIn: m.cache,
    disc: m.disc,
    tps: m.tps,
  }));
}

if (query) {
  list = list.filter((m) => m.id.toLowerCase().includes(query) || String(m.prov || "").toLowerCase().includes(query));
}
if (sort === "fastest") {
  list.sort((a, b) => Number(b.tps || 0) - Number(a.tps || 0) || Number(a.ourIn) - Number(b.ourIn));
} else if (sort === "discount") {
  list.sort((a, b) => Number(b.disc || 0) - Number(a.disc || 0) || Number(a.ourIn) - Number(b.ourIn));
} else {
  list.sort((a, b) => Number(a.ourIn) - Number(b.ourIn));
}

const fmt = (v) => (v == null || v <= 0 ? "—" : v < 0.01 ? `$${v.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}` : `$${v.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`);
const tok = (m) => (m >= 1 ? `${m.toFixed(1)}M` : `${Math.round(m * 1000)}K`);

console.log(`[source=${source}, matched=${list.length}]`);
for (const m of list.slice(0, limit)) {
  const oi = Number(m.ourIn || 0);
  const oo = Number(m.ourOut || 0);
  const ci = m.cacheIn != null ? Number(m.cacheIn) : null;
  const avg = (oi + oo) / 2;
  const stdRun = avg > 0 ? tok(budget / avg) : "—";
  const cacheRun = ci && ci > 0 ? ` (~${tok((budget / (4 * ci + oi + oo)) * 6)} cached)` : "";
  console.log(`${m.id} | In ${fmt(oi)}/1M | Out ${fmt(oo)}/1M | Cache ${fmt(ci)}/1M | $${budget}: ~${stdRun}${cacheRun}${m.tps ? ` | ${Math.round(m.tps)} tok/s` : ""}`);
}
