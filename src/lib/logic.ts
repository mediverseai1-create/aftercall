// Pure, deterministic business logic. No model output is ever used for arithmetic here.
import { createHmac, timingSafeEqual } from "node:crypto";

export const STAGES = ["discovery", "evaluation", "proposal", "negotiation", "won", "lost"] as const;
export type Stage = (typeof STAGES)[number];
export const STAGE_WEIGHT: Record<Stage, number> = { discovery: 0.1, evaluation: 0.3, proposal: 0.55, negotiation: 0.75, won: 1, lost: 0 };

type DealLike = { stage: string; amount: number | string; close_date?: string | null; next_step?: string; decision_maker?: string };

export function pipelineMetrics(deals: DealLike[]) {
  const sum = (l: DealLike[]) => l.reduce((t, d) => t + Math.round(Number(d.amount) * 100), 0) / 100;
  const open = deals.filter((d) => d.stage !== "won" && d.stage !== "lost");
  const won = deals.filter((d) => d.stage === "won");
  const lost = deals.filter((d) => d.stage === "lost");
  const closed = won.length + lost.length;
  return {
    openValue: sum(open), openCount: open.length, wonValue: sum(won), wonCount: won.length, lostCount: lost.length,
    weightedValue: Math.round(open.reduce((t, d) => t + Number(d.amount) * STAGE_WEIGHT[d.stage as Stage] * 100, 0)) / 100,
    winRate: closed ? Math.round((won.length / closed) * 100) : null,
    byStage: STAGES.map((s) => { const l = deals.filter((d) => d.stage === s); return { stage: s, count: l.length, value: sum(l) }; }),
  };
}

export function dealRisks(deal: DealLike, info: { lastCall?: string | null; contacts: number; overdue: number }, today = new Date()) {
  if (deal.stage === "won" || deal.stage === "lost") return [];
  const day = today.toISOString().slice(0, 10);
  const risks: string[] = [];
  const since = info.lastCall ? Math.floor((Date.parse(day) - Date.parse(info.lastCall)) / 86400000) : null;
  if (since === null) risks.push("No call recorded yet");
  else if (since >= 14) risks.push(`No call for ${since} days`);
  if (info.contacts < 2) risks.push("Single-threaded");
  if (!deal.next_step) risks.push("No next step");
  if (!deal.decision_maker) risks.push("Decision maker unknown");
  if (deal.close_date && deal.close_date < day) risks.push("Close date has passed");
  if (info.overdue) risks.push(`${info.overdue} overdue task${info.overdue > 1 ? "s" : ""}`);
  return risks;
}

/** Turns .vtt/.srt captions into plain "Speaker: text" lines. */
export function cleanTranscript(raw: string) {
  return raw.replace(/\r/g, "").split("\n")
    .filter((l) => !/^\s*(WEBVTT|NOTE\b|\d+\s*$)/.test(l) && !l.includes("-->"))
    .map((l) => l.replace(/<v ([^>]+)>/g, "$1: ").replace(/<[^>]+>/g, "").trim())
    .filter(Boolean).join("\n");
}

export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  const s = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) { if (c === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

export function toCsv(rows: Record<string, unknown>[], cols: string[]) {
  const esc = (v: unknown) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formula injection
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

/** Verifies a Stripe-Signature header without the SDK. */
export function verifyStripe(payload: string, header: string, secret: string, nowSec = Math.floor(Date.now() / 1000)) {
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const t = Number(parts.find(([k]) => k === "t")?.[1]);
  if (!t || Math.abs(nowSec - t) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex"));
  return parts.some(([k, v]) => k === "v1" && v?.length === expected.length && timingSafeEqual(Buffer.from(v), expected));
}

/** Maps a paid amount in cents to a plan. Unknown amounts grant nothing. */
export const planForAmount = (cents: number) => ({ 4700: "starter", 5700: "pro", 9700: "business" } as const)[cents as 4700 | 5700 | 9700] ?? null;
