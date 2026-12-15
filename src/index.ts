// ShipReady — Forge action handlers (skeleton, 6 Dec 2026)
// Validated in the spike phase against the live dev site: JQL shapes, field
// names, and scopes are the first things to check with `forge tunnel` logs.
// Uses @forge/api requestJira / requestConfluence (Forge REST, no raw fetch).

import api, { route } from '@forge/api';
import Resolver from '@forge/resolver';

type IssueLite = {
  key: string;
  summary: string;
  status: string;
  priority: string;
  assignee: string;
  updated: string;
};

function toLite(issue: any): IssueLite {
  return {
    key: issue.key,
    summary: issue.fields?.summary ?? '',
    status: issue.fields?.status?.name ?? '',
    priority: issue.fields?.priority?.name ?? '',
    assignee: issue.fields?.assignee?.displayName ?? 'Unassigned',
    updated: issue.fields?.updated ?? '',
  };
}

async function searchJql(jql: string, fields = 'summary,status,priority,assignee,updated') {
  const res = await api.asUser().requestJira(route`/rest/api/3/search?jql=${encodeURIComponent(jql)}&fields=${fields}&maxResults=100`);
  const data = await res.json();
  return (data.issues ?? []).map(toLite);
}

function daysSince(iso: string) {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

// ---- Read actions (also exposed via rovo:mcp) ----

export async function fetchVersionIssues({ version }: { version: string }) {
  const issues = await searchJql(`fixVersion = "${version}" ORDER BY priority DESC, updated DESC`);
  return { version, total: issues.length, issues };
}

export async function getReleaseBlockers({ version }: { version: string }) {
  const [blockedStatus, unassignedHigh] = await Promise.all([
    searchJql(`fixVersion = "${version}" AND status = Blocked`),
    searchJql(`fixVersion = "${version}" AND priority in (P1, P2) AND assignee is EMPTY`),
  ]);
  // Linked blockers ("is blocked by") need the issueLinkType query; the
  // spike phase confirms whether to fold this into the JQL above.
  const seen = new Map<string, IssueLite>();
  [...blockedStatus, ...unassignedHigh].forEach((i) => seen.set(i.key, i));
  return { version, blockers: [...seen.values()] };
}

export async function getStaleIssues({ version }: { version: string }) {
  const issues = await searchJql(`fixVersion = "${version}" AND updated <= -14d ORDER BY updated ASC`);
  return { version, stale: issues.map((i) => ({ ...i, daysStale: daysSince(i.updated) })) };
}

export async function scoreReadiness({ version }: { version: string }) {
  const { issues } = await fetchVersionIssues({ version });
  const { blockers } = await getReleaseBlockers({ version });
  const { stale } = await getStaleIssues({ version });
  const open = issues.filter((i) => i.status !== 'Done');
  const done = issues.length - open.length;

  // Simple transparent scoring: start at 100, deduct per risk. Tuned in testing.
  let score = 100;
  score -= blockers.length * 15;
  score -= open.filter((i) => i.priority === 'P1').length * 10;
  score -= open.filter((i) => i.priority === 'P2').length * 5;
  score -= Math.min(stale.length * 2, 10);
  score = Math.max(0, Math.min(100, score));

  const verdict = score >= 85 && blockers.length === 0 ? 'SHIP' : score >= 60 ? 'SHIP WITH RISKS' : 'NOT READY';
  return {
    version,
    verdict,
    score,
    totals: { issues: issues.length, done, open: open.length, blockers: blockers.length, stale: stale.length },
    risks: blockers.map((b) => ({ key: b.key, severity: b.priority || 'P2', owner: b.assignee, why: `${b.summary} (${b.status})` })),
  };
}

// ---- Write actions (run only on user confirmation in chat) ----

export async function createFollowupIssue({ summary, projectKey, blockedBy }: { summary: string; projectKey: string; blockedBy?: string }) {
  const res = await api.asUser().requestJira(route`/rest/api/3/issue`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        project: { key: projectKey },
        summary,
        issuetype: { name: 'Task' },
        description: {
          type: 'doc',
          version: 1,
          content: [{ type: 'paragraph', content: [{ type: 'text', text: blockedBy ? `Follow-up for blocker ${blockedBy}, created by ShipReady.` : 'Follow-up created by ShipReady.' }] }],
        },
      },
    }),
  });
  const data = await res.json();
  return { key: data.key, url: data.self };
}

export async function commentOnIssue({ issueKey, body }: { issueKey: string; body: string }) {
  const res = await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      body: { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text: body }] }] },
    }),
  });
  const data = await res.json();
  return { id: data.id };
}

export async function draftReleaseNotes({ version, spaceKey }: { version: string; spaceKey: string }) {
  const { issues } = await fetchVersionIssues({ version });
  const done = issues.filter((i) => i.status === 'Done');
  const lines = done.map((i) => `* ${i.key} — ${i.summary}`).join('\n') || 'No done issues in this version yet.';
  const res = await api.asUser().requestConfluence(route`/wiki/rest/api/content`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'page',
      title: `Release notes — ${version} (draft by ShipReady)`,
      space: { key: spaceKey },
      body: { storage: { value: `<p>Release notes for ${version}, drafted by ShipReady.</p><p>${lines.replace(/\n/g, '<br/>')}</p>`, representation: 'storage' } },
    }),
  });
  const data = await res.json();
  return { id: data.id, title: data.title };
}

// ---- Dashboard resolver (jira:projectPage calls these via @forge/bridge invoke) ----

const resolver = new Resolver();
resolver.define('getReadiness', async ({ payload }: any) => scoreReadiness({ version: payload.version }));
resolver.define('getVersionIssues', async ({ payload }: any) => fetchVersionIssues({ version: payload.version }));
export const handler = resolver.getDefinitions();
export const resolverHandler = resolver.getDefinitions();
