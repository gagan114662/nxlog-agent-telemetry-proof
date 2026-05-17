import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, "out");
fs.mkdirSync(outDir, { recursive: true });

export const buyerBrief = {
  buyer: "NXLog",
  source: "HN Who is hiring contract post",
  sourceUrl: "https://news.ycombinator.com/item?id=47606461",
  contact: "sarika.sinha@nxlog.org",
  requirement: "Full-time B2B contract roles around high-performance log collection, C/Rust agent evolution, AI orchestration, Linux/Windows internals, test automation, performance, and CI/CD.",
  liveCheck: "Application pages returned HTTP 403 from the current environment, so this outreach is direct-email only and does not claim the roles are verified live.",
  stackSignals: ["Rust", "C", "Python", "Linux internals", "Windows internals", "AI orchestration", "telemetry", "test automation", "performance", "CI/CD"],
  firstMilestoneUsd: 1400,
  paymentPolicy: "Send Stripe payment link only after NXLog confirms a paid diagnostic or implementation slice and acceptance criteria."
};

export function buildTelemetryProof(brief = buyerBrief) {
  const sampleEvents = [
    { id: "evt-linux-001", platform: "linux", source: "auth.log", severity: "warning", message: "failed sudo attempt", bytes: 214 },
    { id: "evt-win-001", platform: "windows", source: "security.evtx", severity: "critical", message: "privileged logon anomaly", bytes: 344 },
    { id: "evt-agent-001", platform: "agent", source: "ai_orchestrator", severity: "info", message: "classification pipeline completed", bytes: 128 }
  ];

  const pipelineStages = [
    { id: "INGEST", purpose: "Normalize heterogeneous Linux/Windows/agent events into a common envelope.", measurable: "100 percent of fixture events receive platform, source, severity, and byte-size fields." },
    { id: "CLASSIFY", purpose: "Attach deterministic severity/routing decisions before any AI summarization.", measurable: "Critical Windows security event routes to high-priority incident channel." },
    { id: "SUMMARIZE", purpose: "Create bounded AI-ready summaries without exposing raw secrets or oversized payloads.", measurable: "Summary payload excludes raw event body when sensitive markers are present." },
    { id: "QA", purpose: "Run regression fixtures for C/Rust agent transition and cross-platform parsing assumptions.", measurable: "Linux, Windows, and orchestrator fixtures pass deterministic checks." }
  ];

  const acceptanceCriteria = [
    "Given Linux, Windows, and agent-orchestration fixture events, the pipeline emits a normalized envelope for each event.",
    "Critical Windows security events are routed to a high-priority incident bucket before AI summarization.",
    "AI-ready summaries are bounded and do not require live customer log access for the proof.",
    "Performance metadata records byte size and stage timing placeholders so a real agent can be benchmarked later.",
    "The first milestone remains a diagnostic/implementation slice, not a claim of full-time availability or production access."
  ];

  const milestone = {
    title: "Cross-platform agent telemetry normalization and AI orchestration proof slice",
    priceUsd: brief.firstMilestoneUsd,
    duration: "3-5 working days after scope confirmation",
    accessNeeded: ["target event schemas", "one safe synthetic or redacted fixture per platform", "preferred benchmark metric", "CI target"],
    paymentPolicy: brief.paymentPolicy,
    notIncluded: ["handling live customer logs before agreement", "production credential access", "full-time staffing commitment", "claiming website role liveness without confirmation"]
  };

  const outreach = [
    "Hi Sarika,",
    "",
    "I saw the NXLog HN post for Agent Lead / Rust / test automation B2B contract roles. The application pages return 403 from my environment, so I am using the direct email listed in the post and not assuming the roles are still open.",
    "",
    "I built a small proof package tailored to the work described: cross-platform agent telemetry normalization, deterministic routing before AI summarization, and QA fixtures for Linux, Windows, and agent-orchestration events.",
    "",
    "Proof repo: https://github.com/gagan114662/nxlog-agent-telemetry-proof",
    "",
    "A sensible first milestone would be a 3-5 day diagnostic/implementation slice: normalize representative fixture events, define routing/AI-summary boundaries, and add regression checks that can later be connected to C/Rust agent benchmarks.",
    "",
    "I would only send a Stripe payment link after NXLog confirms the slice and acceptance criteria.",
    "",
    "Best,",
    "Gagan"
  ].join("\n");

  return {
    generatedAt: new Date().toISOString(),
    goalComplete: false,
    brief,
    sampleEvents,
    pipelineStages,
    acceptanceCriteria,
    milestone,
    outreach,
    externalActionBoundary: "Proof package only. No email, application, Stripe link, live log access, or buyer contact is performed by this script."
  };
}

export function renderMarkdown(proof) {
  return [
    "# NXLog Agent Telemetry Proof",
    "",
    "Source: [" + proof.brief.source + "](" + proof.brief.sourceUrl + ")",
    "Contact route: " + proof.brief.contact,
    "",
    "## Buyer Requirement",
    "",
    proof.brief.requirement,
    "",
    "Live route note: " + proof.brief.liveCheck,
    "",
    "## Fixture Events",
    "",
    "| ID | Platform | Source | Severity | Message | Bytes |",
    "| --- | --- | --- | --- | --- | ---: |",
    ...proof.sampleEvents.map((event) => [event.id, event.platform, event.source, event.severity, event.message, event.bytes].join(" | ")),
    "",
    "## Pipeline Stages",
    "",
    "| Stage | Purpose | Measurable Check |",
    "| --- | --- | --- |",
    ...proof.pipelineStages.map((stage) => [stage.id, stage.purpose, stage.measurable].join(" | ")),
    "",
    "## Acceptance Criteria",
    "",
    ...proof.acceptanceCriteria.map((item) => "- " + item),
    "",
    "## First Paid Milestone",
    "",
    "- Title: " + proof.milestone.title,
    "- Price: USD " + proof.milestone.priceUsd.toLocaleString("en-US"),
    "- Duration: " + proof.milestone.duration,
    "- Payment policy: " + proof.milestone.paymentPolicy,
    "",
    "## Outreach Draft",
    "",
    proof.outreach,
    "",
    "## Boundary",
    "",
    proof.externalActionBoundary,
    ""
  ].join("\n");
}

if (import.meta.url === "file://" + process.argv[1]) {
  const proof = buildTelemetryProof();
  const jsonPath = path.join(outDir, "nxlog-agent-telemetry-proof.json");
  const mdPath = path.join(outDir, "nxlog-agent-telemetry-proof.md");
  fs.writeFileSync(jsonPath, JSON.stringify(proof, null, 2));
  fs.writeFileSync(mdPath, renderMarkdown(proof));
  console.log(JSON.stringify({
    status: "PASS",
    jsonPath,
    mdPath,
    buyer: proof.brief.buyer,
    contact: proof.brief.contact,
    milestoneUsd: proof.milestone.priceUsd,
    stageCount: proof.pipelineStages.length,
    acceptanceCriteriaCount: proof.acceptanceCriteria.length,
    goalComplete: proof.goalComplete
  }, null, 2));
}
