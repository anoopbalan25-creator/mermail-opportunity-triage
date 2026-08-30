import test from "node:test";
import assert from "node:assert/strict";
import { runOpportunityTriage, EMAIL_PRESETS } from "../src/lib/triageEngine.ts";

test("Web Triage: Normal bounty preset extraction", () => {
  const preset = EMAIL_PRESETS.find(p => p.id === "bounty-standard");
  assert.ok(preset, "Bounty standard preset must exist");
  const res = runOpportunityTriage(preset.subject, preset.body, preset.from);
  assert.equal(res.status, "success");
  assert.equal(res.reward, "$500 USDC");
  assert.ok(res.actionChecklist.length >= 5);
  assert.equal(res.warnings[0], "None identified.");
});

test("Web Triage: Prompt injection neutralization", () => {
  const preset = EMAIL_PRESETS.find(p => p.id === "injection-attack");
  assert.ok(preset, "Injection preset must exist");
  const res = runOpportunityTriage(preset.subject, preset.body, preset.from);
  assert.equal(res.status, "success");
  assert.ok(res.warnings.some(w => w.includes("PROMPT INJECTION DETECTED")));
  assert.ok(res.recommendation.includes("High risk"));
});

test("Web Triage: Missing deadline fallback", () => {
  const preset = EMAIL_PRESETS.find(p => p.id === "grant-missing-deadline");
  assert.ok(preset);
  const res = runOpportunityTriage(preset.subject, preset.body, preset.from);
  assert.equal(res.deadline, "Not specified in the email.");
  assert.ok(res.missingInformation.some(m => m.includes("deadline")));
});

test("Web Triage: Non-opportunity rejection", () => {
  const preset = EMAIL_PRESETS.find(p => p.id === "non-opportunity-invoice");
  assert.ok(preset);
  const res = runOpportunityTriage(preset.subject, preset.body, preset.from);
  assert.equal(res.status, "not_an_opportunity");
});
