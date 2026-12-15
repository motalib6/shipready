# ShipReady

**Is this version ready to ship?** ShipReady is an Atlassian Forge app that answers that question for any Jira fixVersion — with a verdict, a score, and a ranked risk table, inside Jira.

`SHIP` · `SHIP WITH RISKS` · `NOT READY`

Built for **Codegeist 2026** (Apps for Software Teams). Bonus tracks: **Best Agents – Rovo/Assignable agents** and **Best app with Atlassian MCP**.

## The problem

- 70% of software projects fail to be delivered on time (Haystack / J L Partners, 2023).
- Nearly half of organisations see >30% of tech projects delayed or over budget (BCG, 2024). BCG also finds effective early-warning systems raise project success by up to 16 percentage points.
- Native Jira shows % complete — but a version can be 90% done and still unshippable if the last 10% is blocked, stale, or unassigned. Progress bars measure completion, not readiness.

Research behind the design (10 papers reviewed) is in [`research/RESEARCH.md`](research/RESEARCH.md): up to 54% of planned work slips out of its iteration (Blincoe et al. 2019), blocking bugs take up to 2× longer to fix (Valdivia-Garcia et al. 2018), "fixed" ≠ shipped (da Costa et al. 2018), and practitioners explicitly asked for continuous, multidimensional readiness dashboards (Alam et al. 2017).

## The solution

One fixVersion → one verdict:

- **Verdict + score** — SHIP / SHIP WITH RISKS / NOT READY with a 0–100 readiness score, computed only from real issue data. Any open blocker vetoes SHIP.
- **Ranked risk table** — release blockers, stale issues (no update in 14+ days), and unassigned P1/P2 work, each with owner and why it matters. Stale issues are surfaced and nudged, never auto-closed.
- **Three surfaces, one engine** — Jira project-page dashboard, a Rovo agent you can ask *"Is v2.4 ready to ship?"*, and MCP tools for external AI clients (Claude, Cursor, VS Code, custom Rovo agents).
- **Not read-only** — one-click corrective actions with user confirmation: create a follow-up issue linked to the blocker, comment/nudge the owner, draft Confluence release notes.

## How it works

1. **Fetch** — Forge actions pull every issue in the fixVersion via JQL: status, priority, assignee, updated date, blocker links.
2. **Score** — transparent factors (blockers, staleness, unassigned high-priority, completion) produce the score and verdict.
3. **Explain** — the Rovo agent answers from fetched data only, cites issue keys, and never invents issue data.
4. **Act** — write actions run only when the user confirms in chat.

The same four read actions are exposed via `rovo:mcp` as domain MCP tools (verdict/score/risks) that generic Jira tools don't compute. MCP calls run with the invoking user's permissions and installed-workspace scope.

## Tech stack

- Atlassian Forge (Node 22 runtime): `rovo:agent` + 7 `action` modules + `rovo:mcp` + `jira:projectPage` Custom UI
- React dashboard for score, verdict, and risk table
- Jira + Confluence APIs via `@forge/api`; scopes: read/write `jira-work`, read `jira-user`, Confluence content, app storage
- No Forge LLMs (no Codegeist credits) — the Rovo agent reasons over deterministic action data

## Status

Skeleton complete: manifest, 7 actions, agent prompt, React dashboard, research. Deployment to the Atlassian dev site and demo video are in progress; submission target 20 Dec 2026.

## Author

Sk Motalib — B.Tech CSE (AI & ML), Gandhi Engineering College, Bhubaneswar.
