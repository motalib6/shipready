# ShipReady — Windows Setup Guide (aaj, 7 Dec 2026)

**Goal:** aaj setup khatam karo — kal (8–9 Dec) se spike shuru. ShipReady kal raat lock hua tha: Rovo agent + Jira dashboard, "Is version ko ship karna safe hai?" — verdict SHIP / SHIP WITH RISKS / NOT READY. Category: Apps for Software Teams. Deadline 22 Dec 12:00 PM PT = 23 Dec 1:30 AM IST. Submit target: 20 Dec.

**Time:** ~30–45 min. Sab kuch apne Windows laptop pe karna hai (PowerShell use karo).

## 1. Node.js 22 LTS install karo

- nodejs.org kholo → **22 LTS** (Windows Installer `.msi`) download karke install karo.
- PowerShell kholo aur check karo:

```powershell
node -v
npm -v
```

- `node -v` me **v22.x.x** aana chahiye (22.23.4 ya upar). Agar purana Node hai to pehle uninstall karo, phir 22 LTS install karo.

## 2. Forge CLI install karo

```powershell
npm install -g @forge/cli
forge --version
```

## 3. Atlassian API token banao

- https://id.atlassian.com/manage/api-tokens kholo → **Create API token** (Forge scope) → token ko safe jagah save karo — dobara nahi dikhega.
- Token kisi ko mat bhejo, chat me mat paste karo.

## 4. Forge login karo

```powershell
forge login
```

- Email + token daalo jab poochhe.

## 5. App banao

```powershell
forge create
```

- Template poochhe to **Jira** wala chuno → naam: `shipready`
- Phir app folder me jao:

```powershell
cd shipready
```

## 6. Skeleton files copy karo

- `shipready.zip` (is guide ke saath diya hai) ko extract karo.
- Andar ki files — `manifest.yml`, `src/`, `static/dashboard/` — apne naye `shipready` folder me copy karo. Scaffolded files ko replace kar do.
- Dashboard ke liye pehli baar:

```powershell
cd static\dashboard
npm install
cd ..\..
```

## 7. Deploy + install karo (demo site)

```powershell
forge deploy
forge install --demo-site
```

- Pehli baar demo site provision karne ko bolega — haan karo. Demo site me seeded Jira data hota hai, 90 din active rehta hai.
- Apni khud ki dev site chahiye to https://go.atlassian.com/cloud-dev se banao, phir `forge install` (bina `--demo-site`) se us site pe install karo.
- Install hote hi Jira kholo — ShipReady agent + dashboard dikhega.

## 8. Tunnel chalao (dev mode)

```powershell
forge tunnel
```

- Isse hot reload + logs milte hain. Code badlo → save karo → Jira page refresh karo. Tunnel band karne ke baad dobara `forge deploy` karna padta hai.

## Aaj ka check (spike ki taiyari)

- `manifest.yml` ke module keys ek baar Forge manifest reference se verify karo — file me TODO marks hain (`rovo:mcp` actions field + `resources` block).
- `src/prompt.txt` aur manifest ke andar ka prompt same hona chahiye — `prompt.txt` source hai, manifest me copy karo.

## Agar atak jao

- `forge` command nahi mil raha → PowerShell band karke dobara kholo (PATH refresh hota hai).
- Node version galat → Node 22 LTS reinstall karo.
- Login fail ho raha → token dobara banao (purana expire ho sakta hai).
- Deploy pe error aaye → pehle `forge deploy` ka error padho, aksar manifest ka koi key ya scope hota hai.

## Timeline

| Kab | Kya |
|---|---|
| Aaj 7 Dec | Setup ✅ (ye guide) |
| 8–9 Dec | Spike — JQL + scopes `forge tunnel` logs se verify karo |
| 10–14 Dec | Core build |
| 15–17 Dec | MCP + polish |
| 18–20 Dec | Video + submit |

## Skeleton me kya hai

- `manifest.yml` — Rovo agent (ShipReady), 7 actions, `rovo:mcp`, Jira project page dashboard, functions, scopes
- `src/index.ts` — 7 action handlers: fetch-version-issues, get-release-blockers, get-stale-issues, score-readiness, create-followup-issue, comment-on-issue, draft-release-notes
- `src/prompt.txt` — agent prompt
- `static/dashboard/` — React readiness dashboard (Custom UI)
- `README.md` — idea, files, timeline

Official docs: https://go.atlassian.com/dac/platform/forge/getting-started/ — commands isi se verify kiye hain.
