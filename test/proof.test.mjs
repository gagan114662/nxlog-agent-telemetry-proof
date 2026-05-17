import assert from "node:assert/strict";
import { buildTelemetryProof } from "../src/buildProof.mjs";

const proof = buildTelemetryProof();

assert.equal(proof.goalComplete, false);
assert.equal(proof.brief.buyer, "NXLog");
assert.equal(proof.brief.contact, "sarika.sinha@nxlog.org");
assert.equal(proof.milestone.priceUsd, 1400);
assert.match(proof.brief.requirement, /C\/Rust agent evolution/i);
assert.match(proof.brief.liveCheck, /403/i);
assert.ok(proof.brief.stackSignals.includes("AI orchestration"));
assert.equal(proof.sampleEvents.length, 3);
assert.ok(proof.sampleEvents.some((event) => event.platform === "windows" && event.severity === "critical"));
assert.ok(proof.pipelineStages.some((stage) => stage.id === "CLASSIFY"));
assert.ok(proof.acceptanceCriteria.some((item) => /full-time availability/i.test(item)));
assert.match(proof.milestone.paymentPolicy, /after NXLog confirms/i);
assert.match(proof.externalActionBoundary, /No email/i);

console.log(JSON.stringify({
  status: "PASS",
  buyer: proof.brief.buyer,
  contact: proof.brief.contact,
  milestoneUsd: proof.milestone.priceUsd,
  stageCount: proof.pipelineStages.length,
  acceptanceCriteriaCount: proof.acceptanceCriteria.length,
  goalComplete: proof.goalComplete
}, null, 2));
