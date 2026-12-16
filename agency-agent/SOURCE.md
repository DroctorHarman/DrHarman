# Extraction Source & Provenance

| Field | Value |
|---|---|
| **Upstream repository** | [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) |
| **Upstream commit** | `dca2ec4dfad654e7e0b355786aa79566ecdeb7d1` |
| **Upstream commit date** | 2026-12-03 |
| **Upstream commit subject** | Merge pull request #1345 from msitarzewski/integrate/quick-wins-1251-1288 |
| **Extraction date** | 2026-12-16 |
| **License** | MIT License (see [`LICENSE`](LICENSE)) |
| **Divisions extracted** | 18 (all divisions) |
| **Specialist agents extracted** | 283 (all agents, verbatim in `roster/`) |
| **Orchestration kit** | `strategy/` → `orchestration/` (playbooks, runbooks, handoff templates, doctrine) |
| **Examples** | `examples/` → `examples/` (6 files) |

## Excluded Upstream Directories

- `integrations/` — pre-rendered tool-specific exports for third-party IDE/CLI tools (excluded because this pack targets portable Markdown / any LLM chat).
- `scripts/` and `.github/` — upstream CI, lint, and installer shell scripts.
- Note: any tracking query parameters on the originally supplied URL (e.g. `fbclid`) were stripped.

## Division Counts

| Division | Agents |
|---|---:|
| `academic` (Academic) | 6 |
| `design` (Design) | 10 |
| `engineering` (Engineering) | 66 |
| `finance` (Finance) | 5 |
| `game-development` (Game Development) | 21 |
| `gis` (GIS) | 13 |
| `healthcare` (Healthcare) | 3 |
| `marketing` (Marketing) | 37 |
| `paid-media` (Paid Media) | 7 |
| `product` (Product) | 6 |
| `project-management` (Project Management) | 7 |
| `research` (Research) | 1 |
| `sales` (Sales) | 9 |
| `security` (Security) | 12 |
| `spatial-computing` (Spatial Computing) | 6 |
| `specialized` (Specialized) | 59 |
| `support` (Support) | 6 |
| `testing` (Testing) | 9 |
| **Total** | **283** |

## Refreshing from Upstream

```bash
git clone --depth 1 https://github.com/msitarzewski/agency-agents.git /tmp/agency-agents
# Inspect changes vs commit dca2ec4 before copying updated divisions/strategy/examples
# Keep LICENSE attribution and re-run validation on frontmatter + catalog counts.
```
