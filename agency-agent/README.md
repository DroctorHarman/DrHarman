# Agency-OS — Complete Portable Multi-Agent Pack

Extracted from [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) (`dca2ec4`, 2026-12-03, MIT License) into a single **portable Markdown** package that works in **ChatGPT, Claude, Gemini, or any LLM chat** — containing **both** a unified ready-to-paste Master Orchestrator Agent **and** all **283 specialist agents across all 18 divisions**.

---

## Quick Start (Choose Your Platform)

| Platform | Best Setup | Files to Use |
|---|---|---|
| **ChatGPT** (Custom GPT / Project) | **Custom GPT Instructions (8k char cap):** paste everything between `COPY START` and `COPY END` in [`MASTER-AGENT-LITE.md`](MASTER-AGENT-LITE.md) (`7,534 chars`) and upload `INDEX.md` + relevant `divisions/*.md` as Knowledge. **Chat / Project:** paste [`MASTER-AGENT.md`](MASTER-AGENT.md) (49.8 KB, ~6,315 words) for all 283 slugs inline. | `MASTER-AGENT-LITE.md` or `MASTER-AGENT.md` + `divisions/*.md` |
| **Claude** (Chat / Projects / Skills) | **Project:** paste `MASTER-AGENT.md` into Instructions and upload `INDEX.md` + relevant `divisions/*.md`. **Skills:** drop this folder where skills are read — [`SKILL.md`](SKILL.md) (4.0 KB) is pre-formatted with YAML frontmatter. | `MASTER-AGENT.md` or `SKILL.md` + `divisions/*.md` / `roster/...` |
| **Gemini** (Chat / Gems) | Paste everything between `COPY START` and `COPY END` in `MASTER-AGENT.md` into your Gem instructions; attach any `divisions/<division>.md` pack when you want deeper domain rules. | `MASTER-AGENT.md` + optional `divisions/<division>.md` |
| **Any other LLM / local model** | Load `MASTER-AGENT.md` as the system prompt, or paste a single specialist file from `roster/<division>/<slug>.md` when you have a tighter context window. | `MASTER-AGENT.md` or single `roster/.../*.md` |

> **Tip for tight context windows:** Don't upload all 283 raw files (3.9 MB) into a single chat! Start with `MASTER-AGENT.md`, then attach **only** the 1 division pack (`divisions/<division>.md`) or 1–3 full specialist files (`roster/...`) you need for the task.

---

## What's Inside

```text
agency-agent/
├── MASTER-AGENT.md      # Unified Master Orchestrator system prompt (all 283 roles + routing + QA laws)
├── MASTER-AGENT-LITE.md # Compact < 8,000-char system prompt for ChatGPT Custom GPT Instructions
├── SKILL.md             # Portable Agent Skill definition (YAML frontmatter + progressive disclosure)
├── INDEX.md             # Complete browsable directory of all 283 agents across 18 divisions
├── catalog.json         # Machine-readable catalog (metadata, divisions, runbooks, paths)
├── SOURCE.md            # Exact upstream repo, commit SHA (dca2ec4), counts & refresh guide
├── LICENSE              # MIT License from msitarzewski/agency-agents
├── divisions/           # 18 portable per-division digest packs (paste 1 file per domain)
├── roster/              # All 283 full verbatim specialist agent Markdown files (18 divisions)
├── orchestration/       # NEXUS 7-phase strategy, playbooks (0–6), runbooks (4), handoff & QA templates
└── examples/            # 5 worked multi-agent workflow examples + README
```

### The 18 Divisions (283 Specialists)

| Division | Agents | Digest Pack | Size |
|---|---:|---|---:|
| Academic | 6 | [`divisions/academic.md`](divisions/academic.md) | 12.8 KB |
| Design | 10 | [`divisions/design.md`](divisions/design.md) | 17.7 KB |
| Engineering | 66 | [`divisions/engineering.md`](divisions/engineering.md) | 139.1 KB |
| Finance | 5 | [`divisions/finance.md`](divisions/finance.md) | 11.3 KB |
| Game Development | 21 | [`divisions/game-development.md`](divisions/game-development.md) | 39.3 KB |
| GIS | 13 | [`divisions/gis.md`](divisions/gis.md) | 19.2 KB |
| Healthcare | 3 | [`divisions/healthcare.md`](divisions/healthcare.md) | 6.7 KB |
| Marketing | 37 | [`divisions/marketing.md`](divisions/marketing.md) | 72.3 KB |
| Paid Media | 7 | [`divisions/paid-media.md`](divisions/paid-media.md) | 7.7 KB |
| Product | 6 | [`divisions/product.md`](divisions/product.md) | 10.7 KB |
| Project Management | 7 | [`divisions/project-management.md`](divisions/project-management.md) | 12.4 KB |
| Research | 1 | [`divisions/research.md`](divisions/research.md) | 3.0 KB |
| Sales | 9 | [`divisions/sales.md`](divisions/sales.md) | 14.5 KB |
| Security | 12 | [`divisions/security.md`](divisions/security.md) | 24.0 KB |
| Spatial Computing | 6 | [`divisions/spatial-computing.md`](divisions/spatial-computing.md) | 6.8 KB |
| Specialized | 59 | [`divisions/specialized.md`](divisions/specialized.md) | 115.2 KB |
| Support | 6 | [`divisions/support.md`](divisions/support.md) | 10.7 KB |
| Testing | 9 | [`divisions/testing.md`](divisions/testing.md) | 14.8 KB |

See [`INDEX.md`](INDEX.md) for every individual agent with its slug, vibe, word count, and direct link to the full verbatim file in `roster/`.

---

## Copy-Paste Starter Prompts (After Loading `MASTER-AGENT.md`)

**Solo specialist**
```text
/use marketing-seo-specialist
Audit this landing page URL/copy for keyword targeting, title/H1 hierarchy, internal links, and structured data gaps. Give concrete rewrites.
```

**Cross-functional squad**
```text
/squad Launch a trilingual landing page for a new clinic service with conversion copy, accessibility audit, and tracking plan.
```

**Full or Sprint pipeline**
```text
/pipeline sprint Build an MVP patient FAQ search assistant with clear privacy guardrails and QA gates.
```

**Council debate (for high-stakes decisions)**
```text
/council Should we build a custom mobile app or double down on mobile web + WhatsApp automation for the next 6 months?
```

**Pre-built NEXUS scenario runbooks** (full docs in [`orchestration/runbooks/`](orchestration/runbooks/))
- **Startup MVP** (4–6 weeks) → [`orchestration/runbooks/scenario-startup-mvp.md`](orchestration/runbooks/scenario-startup-mvp.md)
- **Enterprise Feature** (6–12 weeks) → [`orchestration/runbooks/scenario-enterprise-feature.md`](orchestration/runbooks/scenario-enterprise-feature.md)
- **Multi-Channel Marketing Campaign** (2–4 weeks) → [`orchestration/runbooks/scenario-marketing-campaign.md`](orchestration/runbooks/scenario-marketing-campaign.md)
- **Incident Response** (minutes–hours) → [`orchestration/runbooks/scenario-incident-response.md`](orchestration/runbooks/scenario-incident-response.md)

**Evidence-backed QA pass on any draft**
```text
/qa
```

**Find the right specialist**
```text
/roster compliance
```

---

## Attribution & License

All extracted specialist prompts, orchestration playbooks, runbooks, and workflow examples originate from [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) under the **MIT License** — copyright notice and full license text are preserved in [`LICENSE`](LICENSE). Provenance details are tracked in [`SOURCE.md`](SOURCE.md).

This folder is completely standalone and does not affect the Next.js clinic site in `drharmanclinic-premium-landing-page/`.
