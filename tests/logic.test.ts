import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { cleanTranscript, dealRisks, parseCsv, pipelineMetrics, planForAmount, toCsv, verifyStripe } from "../src/lib/logic";

test("pipeline totals are exact", () => {
  const m = pipelineMetrics([{ stage: "discovery", amount: "0.10" }, { stage: "discovery", amount: 0.2 }, { stage: "won", amount: 100 }, { stage: "lost", amount: 50 }]);
  assert.equal(m.openValue, 0.3);
  assert.equal(m.weightedValue, 0.03);
  assert.equal(m.winRate, 50);
  assert.equal(pipelineMetrics([]).winRate, null);
});
test("risk rules", () => {
  const r = dealRisks({ stage: "proposal", amount: 1, close_date: "2026-01-01", next_step: "" }, { lastCall: "2026-01-01", contacts: 1, overdue: 2 }, new Date("2026-02-01"));
  assert.deepEqual(r, ["No call for 31 days", "Single-threaded", "No next step", "Decision maker unknown", "Close date has passed", "2 overdue tasks"]);
  assert.deepEqual(dealRisks({ stage: "won", amount: 1 }, { contacts: 0, overdue: 0 }), []);
});
test("captions become speaker lines", () => {
  assert.equal(cleanTranscript("WEBVTT\n\n1\n00:00:01.000 --> 00:00:02.000\n<v Dana>Hello</v>\n"), "Dana: Hello");
});
test("csv round trip and formula guard", () => {
  assert.deepEqual(parseCsv('Name,Close Date\n"Acme, Inc",2026-01-02\n'), [{ name: "Acme, Inc", close_date: "2026-01-02" }]);
  assert.equal(toCsv([{ a: "=1+1", b: 'x"y' }], ["a", "b"]), "a,b\n'=1+1,\"x\"\"y\"");
});
test("stripe signature and plan mapping", () => {
  const body = '{"id":"evt_1"}', secret = "whsec_test", t = 1000;
  const v1 = createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  assert.equal(verifyStripe(body, `t=${t},v1=${v1}`, secret, t), true);
  assert.equal(verifyStripe(body + " ", `t=${t},v1=${v1}`, secret, t), false);
  assert.equal(verifyStripe(body, `t=${t},v1=${v1}`, secret, t + 1000), false, "replay");
  assert.equal(planForAmount(5700), "pro");
  assert.equal(planForAmount(100), null);
});
