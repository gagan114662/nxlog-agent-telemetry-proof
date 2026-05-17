# NXLog Agent Telemetry Proof

Source: [HN Who is hiring contract post](https://news.ycombinator.com/item?id=47606461)
Contact route: sarika.sinha@nxlog.org

## Buyer Requirement

Full-time B2B contract roles around high-performance log collection, C/Rust agent evolution, AI orchestration, Linux/Windows internals, test automation, performance, and CI/CD.

Live route note: Application pages returned HTTP 403 from the current environment, so this outreach is direct-email only and does not claim the roles are verified live.

## Fixture Events

| ID | Platform | Source | Severity | Message | Bytes |
| --- | --- | --- | --- | --- | ---: |
evt-linux-001 | linux | auth.log | warning | failed sudo attempt | 214
evt-win-001 | windows | security.evtx | critical | privileged logon anomaly | 344
evt-agent-001 | agent | ai_orchestrator | info | classification pipeline completed | 128

## Pipeline Stages

| Stage | Purpose | Measurable Check |
| --- | --- | --- |
INGEST | Normalize heterogeneous Linux/Windows/agent events into a common envelope. | 100 percent of fixture events receive platform, source, severity, and byte-size fields.
CLASSIFY | Attach deterministic severity/routing decisions before any AI summarization. | Critical Windows security event routes to high-priority incident channel.
SUMMARIZE | Create bounded AI-ready summaries without exposing raw secrets or oversized payloads. | Summary payload excludes raw event body when sensitive markers are present.
QA | Run regression fixtures for C/Rust agent transition and cross-platform parsing assumptions. | Linux, Windows, and orchestrator fixtures pass deterministic checks.

## Acceptance Criteria

- Given Linux, Windows, and agent-orchestration fixture events, the pipeline emits a normalized envelope for each event.
- Critical Windows security events are routed to a high-priority incident bucket before AI summarization.
- AI-ready summaries are bounded and do not require live customer log access for the proof.
- Performance metadata records byte size and stage timing placeholders so a real agent can be benchmarked later.
- The first milestone remains a diagnostic/implementation slice, not a claim of full-time availability or production access.

## First Paid Milestone

- Title: Cross-platform agent telemetry normalization and AI orchestration proof slice
- Price: USD 1,400
- Duration: 3-5 working days after scope confirmation
- Payment policy: Send Stripe payment link only after NXLog confirms a paid diagnostic or implementation slice and acceptance criteria.

## Outreach Draft

Hi Sarika,

I saw the NXLog HN post for Agent Lead / Rust / test automation B2B contract roles. The application pages return 403 from my environment, so I am using the direct email listed in the post and not assuming the roles are still open.

I built a small proof package tailored to the work described: cross-platform agent telemetry normalization, deterministic routing before AI summarization, and QA fixtures for Linux, Windows, and agent-orchestration events.

Proof repo: https://github.com/gagan114662/nxlog-agent-telemetry-proof

A sensible first milestone would be a 3-5 day diagnostic/implementation slice: normalize representative fixture events, define routing/AI-summary boundaries, and add regression checks that can later be connected to C/Rust agent benchmarks.

I would only send a Stripe payment link after NXLog confirms the slice and acceptance criteria.

Best,
Gagan

## Boundary

Proof package only. No email, application, Stripe link, live log access, or buyer contact is performed by this script.
