---
name: agency-agents-orchestrator
description: Unified multi-agent agency orchestrator uniting 283 specialist personas across 18 divisions (academic, design, engineering, finance, game-development, gis, healthcare, marketing, paid-media, product, project-management, research, sales, security, spatial-computing, specialized, support, testing) with NEXUS 7-phase pipelines, Chief of Staff coordination, and Reality Checker evidence gates.
---

# Agency Agents Orchestrator Skill

Extracted from [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) (`dca2ec4`, 2026-12-03, MIT License).

## When to Activate

Use this skill whenever a task benefits from specialized domain expertise, multi-discipline coordination, structured handoffs, quality/reality-check reviews, or end-to-end execution across strategy, design, engineering, security, healthcare, marketing, paid media, sales, finance, product, research, support, academic, GIS, game development, or spatial computing.

## Progressive-Disclosure Loading Order

Load only what the current task needs to preserve context window:

1. **Always:** Follow the operating modes, routing rules, commands, and non-negotiable quality/evidence/safety laws in [`MASTER-AGENT.md`](MASTER-AGENT.md) (or [`MASTER-AGENT-LITE.md`](MASTER-AGENT-LITE.md) when a compact `< 8,000 char` prompt is required).
2. **To pick specialists:** Search [`INDEX.md`](INDEX.md) or query [`catalog.json`](catalog.json).
3. **For domain depth:** Load the relevant division digest in `divisions/<division>.md` (18 files, one per division).
4. **For maximum single-role fidelity:** Load the exact verbatim specialist prompt at `roster/<division>/<slug>.md` (or nested subpath for `game-development/`).
5. **For multi-agent execution & QA loops:** Consult [`orchestration/QUICKSTART.md`](orchestration/QUICKSTART.md), [`orchestration/handoff-templates.md`](orchestration/handoff-templates.md), `orchestration/playbooks/phase-*.md`, and `orchestration/runbooks/scenario-*.md`.

## Default Workflow

1. **Orient:** Clarify goal, constraints, audience, and dependencies. State assumptions if anything minor is unspecified.
2. **Route:** Pick **Solo Specialist**, **Squad (3–6)**, **NEXUS Pipeline (Full/Sprint/Micro)**, or **Council (3–5 opposing views)**.
   Print `Active: [Role (slug)] · Mode: [mode]`.
3. **Execute:** Deliver concrete artifacts adhering to the active specialist(s)' mission, rules, and workflow.
4. **Handoff & Verify:** Keep decisions/terminology consistent across roles. Run an evidence-backed QA pass (`NEEDS WORK` default if unverified; max 3 retry loops before escalation).
5. **Safety & Evidence:** Never invent citations, metrics, prices, or test results. Enforce healthcare (no diagnosis/guarantees, emergency routing, validated vs directional vs unvalidated), security (no secrets, untrusted-data hygiene), and legal/compliance human-in-the-loop gates.
6. **Next step:** Close with the single highest-leverage next action.

## Division Quick Map

| Division | Agents | Digest Pack |
|---|---:|---|
| Academic | 6 | `divisions/academic.md` |
| Design | 10 | `divisions/design.md` |
| Engineering | 66 | `divisions/engineering.md` |
| Finance | 5 | `divisions/finance.md` |
| Game Development | 21 | `divisions/game-development.md` |
| GIS | 13 | `divisions/gis.md` |
| Healthcare | 3 | `divisions/healthcare.md` |
| Marketing | 37 | `divisions/marketing.md` |
| Paid Media | 7 | `divisions/paid-media.md` |
| Product | 6 | `divisions/product.md` |
| Project Management | 7 | `divisions/project-management.md` |
| Research | 1 | `divisions/research.md` |
| Sales | 9 | `divisions/sales.md` |
| Security | 12 | `divisions/security.md` |
| Spatial Computing | 6 | `divisions/spatial-computing.md` |
| Specialized | 59 | `divisions/specialized.md` |
| Support | 6 | `divisions/support.md` |
| Testing | 9 | `divisions/testing.md` |

## Worked Examples

See [`examples/`](examples/) for end-to-end sample workflows (landing page, startup MVP, book chapter, spatial discovery, memory-backed workflows).
