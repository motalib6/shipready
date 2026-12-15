# ShipReady — Research for Codegeist 2026

Researched 15 Dec 2026 (academic papers, Atlassian Forge/Rovo/MCP docs, Codegeist Devpost page, competitor landscape, problem statistics). Every number below carries its source. Anything not verified is marked **UNVERIFIED** — do not put unverified items in the PPT/submission without re-checking.

**Project:** Forge app — Rovo agent + Jira project-page dashboard answering "Is this version ready to ship?" for a fixVersion: verdict SHIP / SHIP WITH RISKS / NOT READY, readiness score 0–100, risk table (blockers, stale issues, unassigned P1/P2), one-click actions (create follow-up issue, comment, draft Confluence release notes), actions also exposed as MCP tools (`rovo:mcp`). Category: Apps for Software Teams. Deadline: 22 Dec 2026 12:00 PM PST = 23 Dec 2026 1:30 AM IST.

---

## ⚠️ Read first: differentiation warning

The verdict + score + Rovo + MCP pattern is **already crowded**, both on the Atlassian Marketplace and among Codegeist 2026 entries (details in §3). ShipReady must **not** claim "first/only in-Jira release verdict", "only Rovo verdict", or "only MCP". The defensible wedge is the **combination**: dashboard risk table + scored triage (blockers / stale / unassigned P1/P2) + **one-click corrective actions** + MCP. Most direct rivals are read-only or approval-gate based. Foreground the actions and the exact triage workflow in the video/PPT.

Also fix the manifest before deploy (see §4): `rovo:mcp` requires `name` + `tools` fields — the current skeleton uses `actions:`, which does not match the docs.

---

## 1. Problem evidence (statistics, all sourced)

### Release delays and decision pain
- **70% of software projects fail to be delivered on time** — Haystack-commissioned survey by J L Partners, 500 US/UK developers, reported 14 Dec 2023. https://www.computerweekly.com/news/366563212/Developer-burnout-caused-by-flawed-productivity-metrics
- **Nearly half of respondents said >30% of their org's technology projects suffer delays or budget overruns; nearly 1 in 5 said unsatisfactory outcomes occur >50% of the time. Effective early-warning systems increase success rates by up to 16 percentage points** — BCG, *Software Projects Don't Have to Be Late and Costly* (2024), C-suite survey across 25 industries. The early-warning line is the single best stat for ShipReady's pitch. https://www.bcg.com/publications/2024/software-projects-dont-have-to-be-late-costly-and-irrelevant
- **69% of developers lose 8+ hours/week to inefficiencies** (technical debt, poor documentation, lack of focus/clear direction); 97% lose significant time — Atlassian *State of Developer Experience Report 2024* (with DX + Wakefield Research, 2,100+ developers/managers; vendor-sponsored). https://www.atlassian.com/developer-experience
- **58% of knowledge workers' time goes to "work about work"** (status updates, searching for info, app switching) — Asana *Anatomy of Work Index 2022*, 10,624 knowledge workers (vendor-sponsored, all knowledge workers not just developers, via secondary summaries). https://getuplift.ai/blog/back-office-automation-software
- DORA 2024 delivery spread (secondary transcription, primary PDF not opened): Elite 19% (on-demand deploys, 5% change fail), Low 25% (deploy monthly–6-monthly, 40% change fail). https://infrazen.io/dora-metrics

### From the academic papers (see §2)
- Readiness should be **continuously monitored, multidimensional, dashboard-based** — practitioners explicitly requested this (Alam et al. 2017, survey of 49 + 40 practitioners).
- Release readiness is **classifiable from Jira issue data**: 76–79% accuracy across 4 Apache projects, 90 releases, 3,722 issues (Alam et al. 2016).
- **Up to 54% of high-level requirements missed their planned iteration** in three large IBM projects, mostly pushed to next iteration/release (Blincoe et al. 2019).
- **Blocking bugs took up to 2× longer to fix** than non-blocking (median 129 vs 69 days in one case study), needed 1.2–4.7× more code to fix; manual identification alone took a median 3–18 days in the authors' earlier work (Valdivia-Garcia et al. 2018).
- **Fixed ≠ shipped**: integration of 34–60% of fixed issues in traditional-release projects (Eclipse, ArgoUML) and 98% in a rapid-release project (Firefox) was prevented in one or more releases; 20,995 fixed issues studied (da Costa et al. 2018).
- **Stale automation helps but can hurt**: Stale Bot cleared backlogs across 20 large OSS projects but heavy-handed auto-closing reduced active contributors — surface and nudge, don't silently close (Khatoonabadi et al. 2023).

### Honest gap
No credible published statistic was found specifically quantifying **stale Jira issues, unassigned P1/P2 issues, or go/no-go meeting time**. Do not invent one. That pain is supported qualitatively (native Jira's %-complete blind spot, §3) plus the general delay/inefficiency stats above.

---

## 2. Key papers

PDFs downloaded to `research/papers/` where an open-access copy was reachable (6 of 9 attempted; 3 author-copy servers returned empty replies from this network — links recorded; 1 paper has no verified open PDF). DOIs for papers 1, 2, 7 were not shown in search results — **UNVERIFIED**, check ACM/IEEE before citing a DOI.

| # | Paper | Authors | Year | Venue | Link | PDF downloaded? | Takeaway for ShipReady |
|---|-------|---------|------|-------|------|-----------------|------------------------|
| 1 | A Two-staged Survey on Release Readiness | S. M. Didar Al Alam, Maleknaz Nayebi, Dietmar Pfahl, Guenther Ruhe | 2017 | EASE 2017, pp. 374–383 | https://publications.polymtl.ca/view/type/conference=5Fitem/2017.html (author copy: https://www.old.ruhe.cpsc.ucalgary.ca/downloads/publications/conference/A%20Two-staged%20Survey%20on%20Release%20Readiness.pdf) | No — server empty reply; link recorded | Practitioners want readiness measured continuously through the cycle, not judged at the end, and not on quality alone; they explicitly requested multidimensional dashboards. Direct justification for dashboard + score. |
| 2 | Release Readiness Classification: An Explorative Case Study | S. M. Didar Al Alam, Dietmar Pfahl, Guenther Ruhe | 2016 | ESEM 2016, 27:1–27:7 | https://dblp.org/db/conf/esem/esem2016.html (author copy: https://www.old.ruhe.cpsc.ucalgary.ca/downloads/publications/conference/Release%20Readiness%20Classification.pdf) | No — server empty reply; link recorded | Readiness as ready/non-ready classification from Jira data (4 Apache projects, 90 releases, 3,722 issues, Random Forest, 76–79% accuracy). Closest precedent for a SHIP / NOT READY verdict from fixVersion issues. |
| 3 | High-level software requirements and iteration changes: a predictive model | Kelly Blincoe, Ali Dehghan, Abdoul-Djawadou Salaou, Adam Neal, Johan Linåker, Daniela Damian | 2019 | Empirical Software Engineering 24(3), 1610–1648 | https://doi.org/10.1007/s10664-018-9656-z | Yes — `2019-blincoe-et-al-iteration-changes-predictive-model.pdf` | Up to 54% of high-level requirements missed their planned iteration (3 IBM projects). Supports flagging at-risk / repeatedly-moved fixVersion items before they silently slip. |
| 4 | Characterizing and predicting blocking bugs in open source projects | Harold Valdivia-Garcia, Emad Shihab, Meiyappan Nagappan | 2018 | Journal of Systems and Software 143, 44–58 | https://doi.org/10.1016/j.jss.2018.03.053 | No — no verified open PDF (publisher/ResearchGate request only) | Blockers delay releases and other fixes; early flagging matters. Justifies blockers topping the risk table and vetoing a SHIP verdict. |
| 5 | An empirical study of the integration time of fixed issues | Daniel Alencar da Costa, Shane McIntosh, Uirá Kulesza, Ahmed E. Hassan, Surafel Lemma Abebe | 2018 | Empirical Software Engineering 23(1), 334–383 | DOI 10.1007/s10664-017-9520-6 | Yes — `2018-da-costa-et-al-integration-time-fixed-issues.pdf` | "Done" in the tracker ≠ "in the release". ShipReady should distinguish resolved-in-Jira from actually included in the fixVersion. |
| 6 | Understanding the Helpfulness of Stale Bot for Pull-based Development | SayedHassan Khatoonabadi, Diego Elias Costa, Suhaib Mujahid, Emad Shihab | 2023 | ACM TOSEM; arXiv:2305.18150 | http://arxiv.org/abs/2305.18150 · https://doi.org/10.1145/3624739 | Yes — `2023-khatoonabadi-et-al-stale-bot-helpfulness.pdf` | Automated stale-tracking cleared backlogs in 20 large projects, but auto-closing reduced contributors. ShipReady should surface/nudge stale issues, not close them. |
| 7 | An Empirical Study on Obsolete Issue Reports | Zexuan Li, Hao Zhong | 2021 | ASE 2021 NIER, pp. 1317–1321 | https://conf.researchr.org/details/ase-2021/ase-2021-nier-track/4/An-Empirical-Study-on-Obsolete-Issue-Reports | Yes — `2021-li-zhong-obsolete-issue-reports.pdf` | Issue reports go obsolete as code changes (70,180 commits, 46,257 reports, 5 Apache projects). Old untouched fixVersion issues may no longer describe real work — re-validate before shipping. |
| 8 | A Large-Scale Empirical Study of Just-In-Time Quality Assurance | Yasutaka Kamei, Emad Shihab, Bram Adams, Ahmed E. Hassan, Audris Mockus, Anand Sinha, Naoyasu Ubayashi | 2013 | IEEE TSE 39(6), 757–773 | https://doi.org/10.1109/TSE.2012.70 (author copy: https://das.encs.concordia.ca/pdf/Kamei_TSE2013.pdf) | No — server empty reply; link recorded | Fine-grained, early risk prediction works (68% avg accuracy, 64% recall; 20% inspection effort found 35% of defect-inducing changes). Supports a transparent factor-based score pointing at the riskiest items. |
| 9 | Large Language Model-Based Agents for Software Engineering: A Survey | Junwei Liu, Kaixin Wang, Yixuan Chen, Xin Peng, Zhenpeng Chen, Lingming Zhang, Yiling Lou | 2024 (arXiv; accepted TOSEM) | arXiv:2409.02977 | http://arxiv.org/abs/2409.02977 · https://dl.acm.org/doi/10.1145/3796507 | Yes — `2024-liu-et-al-llm-agents-software-engineering-survey.pdf` | Survey of 124 papers on LLM SE agents (planning, memory, tool use). Frames Rovo + MCP tools as a recognised agent pattern, not a standalone chatbot. |
| 10 | SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering | John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, Ofir Press | 2024 | NeurIPS 2024; arXiv:2405.15793 | https://arxiv.org/abs/2405.15793v2 | Yes — `2024-yang-et-al-swe-agent.pdf` | Agent performance depends heavily on the tools/interface given to the model. Well-designed MCP tools are the differentiator; human one-click actions are the guardrail. |

---

## 3. Competitor / tool landscape

### Native Jira (baseline)
Releases add a Fix versions field + Releases tab; the release page shows a progress bar, approvers (Approve/Decline), and dev-tool warnings (open PRs, unreviewed code, failing builds). It does **not** compute a verdict, readiness score, or ranked risk table, and offers no agent/MCP answer. A release can be 90% complete and still late if the last 10% is unassigned or blocked — "Progress bars measure completion, not timing." Sources: https://support.atlassian.com/jira-software-cloud/docs/enable-releases-and-versions · https://support.atlassian.com/jira-software-cloud/docs/use-the-release-page-to-check-the-progress-of-a-version · https://community.atlassian.com/forums/discussion/3212129/create-a-release-in-jira-a-practical-release-management-guide

### Direct in-Jira Marketplace rivals (highest relevance)
1. **Release Gate for Jira** — closest rival. Free (published 2026-11-04): a **Rovo agent** answering GO / GO WITH RISKS / NO-GO for a Jira version from seven fixed checks (open blockers, passed release date, open bugs, unowned work, done without resolution, missing date, empty version). Read-only. https://marketplace.atlassian.com/apps/2098465123 — Differentiate on: score, stale detection, unassigned P1/P2 specifically, dashboard risk table, one-click actions, MCP.
2. **Greenlight — Release Readiness & Approvals** — paid (price shown 11 USD, unit/term **UNVERIFIED**). Sign-off gates (QA/Security/Docs/Legal), checklists, audit trail, readiness export, optional Rovo agent. https://marketplace.atlassian.com/apps/3699874437/greenlight-release-readiness-approvals — ShipReady is lighter: automatic scoring, no gate setup.
3. **Release Readiness for Jira** — paid (10 USD shown, unit **UNVERIFIED**). User-defined JQL criteria, evidence grid, locked decision record. Explicitly "No readiness percentage… never tells you to ship." https://marketplace.atlassian.com/apps/2207519188/release-readiness-for-jira — ShipReady's score + verdict + actions is the opposite design choice; say so.
4. **Release Scheduler for Jira** — paid (11 USD shown, unit **UNVERIFIED**). Calendars, **readiness scores**, dependencies, deployments. https://marketplace.atlassian.com/apps/2929181629/release-scheduler-for-jira — Do not claim score uniqueness.
5. **Capacity Planning, Release Management, Roadmaps & Timeline** — paid (33 USD shown, unit **UNVERIFIED**). Portfolio roadmaps, capacity forecasts, Confluence readiness reports. https://marketplace.atlassian.com/apps/2416677840/capacity-planning-release-management-roadmaps-timeline — Portfolio-heavy vs single-version verdict.

### Codegeist 2026 near-identical entries (assume judges see these)
- **ReleaseReady** — 0–100 risk score, fixVersion verdict READY / AT RISK / NOT READY, Rovo agent, MCP via `rovo:mcp`. https://devpost.com/software/releaseready-mokanw
- **Shipwright** — seven checks, score from 100, Ship / Ship with eyes open / Not yet, Rovo agent + six MCP tools. https://devpost.com/software/shipwright-whmbc6
- **ShipSignal** — SHIP / CONDITIONAL / NO_SHIP, 0–100 score, blockers + unmerged PRs + Confluence checks, Rovo agent. https://devpost.com/software/shipsignal-9u2vkz
- **ShipCheck** — 0–100 release-confidence on epics, what-if simulation as MCP tool. https://github.com/HasanAsgap/shipcheck/blob/main/README.md
- **ReleaseGuard MCP** — `rovo:mcp`, 0–100 score, GO / CONDITIONAL / HOLD, Confluence release notes. https://glama.ai/mcp/servers/needsbuilder/releaseguard-mcp

### Engineering-intelligence platforms (adjacent tier)
All verified to exist; org-level DORA/analytics outside Jira, none gives a per-fixVersion verdict inside Jira:
- **LinearB** — DORA/delivery metrics, PR automation, AI review, own MCP server. Reported $29/user/mo Essentials, $59 Enterprise (annual). https://hokai.io/hub/tools/linearb
- **Sleuth** — deployment tracking/DORA, post-deploy health. Pricing conflicting across sources — **UNVERIFIED**. https://busfactor.tech/blog/busfactor-vs-sleuth
- **Jellyfish** — allocation/DevFinOps, quote-only pricing. http://jellyfish.co/library/jellyfish-vs-weave/
- **Swarmia** — DORA/DevEx; free ≤9 devs, Standard $45/dev/mo, Enterprise $55 (annual). https://www.swarmia.com/pricing/
- **Waydev** — DORA/SPACE dashboards; pricing conflicting — **UNVERIFIED**. https://www.toolworthy.ai/tool/waydev-co
- **Athenian** — effectively defunct; do not pitch against it. https://www.scrums.com/blog/athenian-alternative-dora-metrics

### Safe gap statement
> Big platforms (LinearB, Jellyfish, Swarmia, Waydev, Sleuth) measure how engineering orgs deliver over time — DORA trends, allocation, AI ROI — outside Jira. Native Jira shows % complete and dev-sync warnings but no verdict. ShipReady answers the release-day question where the work already lives: one fixVersion, one verdict (SHIP / SHIP WITH RISKS / NOT READY), a scored ranked risk table (blockers, stale, unassigned P1/P2), one-click fixes, and the same answer via Rovo agent and MCP tools for external agents.

Avoid: "only/first release-readiness app for Jira", "only Rovo verdict", "only MCP" — all contradicted above.

---

## 4. Rovo + MCP technical notes (build-relevant)

### Forge modules
- `rovo:agent` — configurable agent (prompt, conversationStarters, actions, skills) in Jira/Confluence workflows. https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/
- `action` — executable operation/API call an agent can invoke; return value passes back to the agent. Tutorial pattern: query → action (e.g. getIssues) → analysis. https://developer.atlassian.com/platform/forge/build-a-jira-issue-analyst-rovo-agent
- `rovo:skill` — reusable task instructions (Preview). `rovo:agentConnector` — external remote agents in Jira. Overview: https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-index/
- `jira:projectPage` — app tab in Jira project navigation; supports subpages (Custom UI). https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/

### `rovo:mcp` — manifest corrections needed
Source: https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-mcp/
- Status: **Preview**, fully supported, active development.
- **At most one `rovo:mcp` module per app.**
- Required fields: `key`, **`name`** (≤30 chars, MCP server name), **`tools`** (list of action keys, each <64 chars, **max 50**). ⚠️ Current ShipReady skeleton uses `actions:` and has no `name` — **fix to `tools:` + add `name` before deploy.**
- Tools are available to custom agents in Rovo Studio; third-party MCP client exposure is **disabled by default** — a site/org admin enables it per app installation in Atlassian Administration.
- Endpoint per installed app: `https://mcp.atlassian.com/forge/<appId>` (UUID part of `app.id`); OAuth 2.1 consent; runs with invoking user's permissions; app-based tools only access the installed workspace.
- **From 5 Jan 2027**, apps with `rovo:mcp` must also define `app.rovo` metadata or deployments get blocked. Judging runs into Jan/Feb 2027 (secondary source, **UNVERIFIED** on official rules) — add `app.rovo` metadata now to be safe.
- Tutorial: Rovo activated, `@forge/cli` 13.3.0+, `forge module add` → Rovo → `rovo:mcp`. https://developer.atlassian.com/platform/forge/build-a-hello-world-rovo-mcp/

### Atlassian's own MCP server (context for pitch)
Cloud-hosted; connects Claude/ChatGPT/Cursor/VS Code etc. to Jira, Confluence, JSM, Bitbucket, Compass, Loom. v2 recommended: `https://mcp.atlassian.com/v2/mcp`. Relevant Jira tools: `searchJiraIssuesUsingJql`, `getJiraProjectVersions`, `getJiraProjectVersionRelatedWork`, `createJiraIssue`, `transitionJiraIssue`, `addOrEditJiraIssueComment`, `manageJiraProjectVersion`. Sources: https://atlassian.github.io/atlassian-mcp-server/ · https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/
Pitch distinction (inference, not a sourced claim): Atlassian's server gives generic Jira tools; ShipReady's `rovo:mcp` exposes **domain** tools (verdict/score/risks for a fixVersion) that generic tools don't compute.

### Dev environment
Free pre-configured dev site (Jira, Confluence, JSM, Rovo Enterprise, Studio, seeded data) for 90 days via `forge site provision`; Node 20+; `npm install -g @forge/cli`; API token + `forge login`; `forge install --demo-site`. https://codegeist2026.devpost.com/resources
Forge LLMs: optional, not required, charged if called, **no Codegeist LLM credits** — build with Rovo instead. https://codegeist2026.devpost.com/

---

## 5. Codegeist 2026 — categories, prizes, judging

Source fetched directly: https://codegeist2026.devpost.com/ and https://codegeist2026.devpost.com/resources
Theme: "Build with context. Ship with confidence." Build a Forge app integrating ≥1 Atlassian product/capability (Jira, Confluence, JSM, Bitbucket, Teamwork Graph, Rovo).

**Categories (3):** Apps for Software Teams ("smarter code reviews, deployment awareness, issue triage" — ShipReady fits here), Apps for Business Teams, Apps for Specialized Industries.

**Bonus prizes — both targets exist, $1,500 × 6 winners each:**
- **Best Agents – Rovo/Assignable agents**: Forge app with `rovo:agent` or `rovo:agentConnector`, or reusable `rovo:skill`/`rovo:action` modules other agents can invoke.
- **Best app with Atlassian MCP** (official name — use this, not "Best MCP App"): Forge app exposing an MCP server via `rovo:mcp`; can combine with open-source skill.md files for third-party agents.
- Also: Best Teamwork Graph integration ($1,500 × 6); Best Marketplace published app ($1,500 × 6).

**Main prizes per category:** 1st $15,000 (+ 2 Team 2027 AMER tickets, travel not included), 2nd $8,000, 3rd $5,000. Participation swag: 300 winners, first-come-first-served. Total $120,000+.

**Deadline:** 22 Dec 2026 12:00 PM PST = 23 Dec 2026 1:30 AM IST.

**What to submit:** (1) installation link + instructions for judges; (2) demo video <5 min, YouTube public, showing project **and bonus-prize specifics**; (3) category + bonus prizes entered; (4) explanation of main technology requirement; (5) complete Devpost form before deadline.

**Judging criteria (5 × 20%):** Technological Implementation (genuine, working, non-trivial — not a shallow wrapper), Design (complete coherent product, not just PoC), Potential Impact (credible specific case), Innovation/Idea (differs from existing — see §3 warning), Presentation (end-to-end video; problem/who/why).

**UNVERIFIED:** eligibility details, team-size limits, judging period (secondary source says 5 Jan–3 Feb 2027, two-stage), and whether one submission can win multiple bonus prizes simultaneously. Confirm on the Devpost rules page before relying on these.

---

## 6. PPT-ready bullets (grounded in the research above)

**Problem**
- 70% of software projects miss their delivery date (Haystack/J L Partners 2023); BCG (2024): nearly half of orgs see >30% of tech projects delayed or over budget.
- Native Jira shows % complete — but a version can be 90% done and still unshippable if the last 10% is blocked, stale, or unassigned. Progress bars measure completion, not readiness.
- Research: up to 54% of planned work slips out of its iteration (Blincoe et al. 2019); blocking bugs take up to 2× longer to fix (Valdivia-Garcia et al. 2018); "fixed" issues often aren't in the release (da Costa et al. 2018).
- Go/no-go decisions today = manual JQL spelunking + status meetings. 69% of developers already lose 8+ hrs/week to inefficiency (Atlassian 2024).

**Solution**
- ShipReady: one fixVersion → one verdict — SHIP / SHIP WITH RISKS / NOT READY — with a 0–100 readiness score and a ranked risk table (blockers, stale >14 days, unassigned P1/P2).
- Three surfaces, one engine: Jira project-page dashboard, Rovo agent ("Is v2.4 ready to ship?"), and MCP tools for external AI clients.
- Not read-only: one-click corrective actions — create follow-up issue, comment/nudge owner, draft Confluence release notes. (This is the differentiator vs read-only rivals — demo it.)
- Evidence-based design: continuous multidimensional readiness monitoring is exactly what practitioners asked for (Alam et al. 2017); readiness is classifiable from tracker data at 76–79% accuracy (Alam et al. 2016).

**How it works**
- Forge actions fetch fixVersion issues via JQL (status, priority, assignee, updated date, blocker links); deterministic scoring factors → verdict + score; blockers veto SHIP.
- Rovo agent prompt enforces: never invent issue data, cite issue keys, write actions only on user confirmation.
- Same actions exposed via `rovo:mcp` (max 50 tools; ShipReady exposes the 4 read actions) so Claude/Cursor/custom Rovo agents can ask the same question. Note: external MCP exposure needs admin enablement — show it enabled in the demo site.
- Stale issues are surfaced and nudged, never auto-closed (Khatoonabadi et al. 2023: auto-closing drives contributors away).

**Tech stack**
- Atlassian Forge (Node 22 runtime), `rovo:agent` + 7 `action` modules + `rovo:mcp` + `jira:projectPage` Custom UI (React dashboard).
- Jira REST via `@forge/api` requestJira/requestConfluence; scopes read/write:jira-work, read:jira-user, Confluence content, storage:app.
- No Forge LLMs (no Codegeist credits) — Rovo agent does the reasoning over deterministic action data.

**Impact**
- BCG: effective early-warning systems raise project success by up to 16 percentage points — ShipReady is that early-warning layer for the release decision.
- Replaces manual go/no-go prep with a 10-second verdict inside Jira, where the work already lives; no separate analytics platform or per-developer seat rollout (adjacent platforms run $29–$59/dev/month).
- Category fit: Apps for Software Teams; bonus tracks: Best Agents + Best app with Atlassian MCP ($1,500 × 6 each).
- Honest framing for Innovation criterion: verdict/score/MCP pattern exists (Marketplace + Codegeist rivals) — ShipReady's novelty is the scored triage + one-click fixes + agent/MCP combination in one app. Do not claim first/only.
