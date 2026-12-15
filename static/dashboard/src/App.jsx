import React, { useState } from 'react';
import { invoke } from '@forge/bridge';

// ShipReady dashboard (Custom UI, jira:projectPage) — skeleton, 6 Dec 2026
// Built with `npm run build` inside static/dashboard; the output folder is
// what manifest.yml `resources` points at. Keep it dependency-light.

function verdictColor(v) {
  if (v === 'SHIP') return '#1f8453';
  if (v === 'SHIP WITH RISKS') return '#b25e09';
  return '#c9372c';
}

export default function App() {
  const [version, setVersion] = useState('v2.4');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function check() {
    setLoading(true);
    try {
      const res = await invoke('getReadiness', { version });
      setData(res);
    } catch (e) {
      setData({ error: String(e?.message || e) });
    }
    setLoading(false);
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16, maxWidth: 720 }}>
      <h2>ShipReady — Release Readiness</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={version}
          onChange={(e) => setVersion(e.target.value)}
          placeholder="fixVersion, e.g. v2.4"
          style={{ padding: 8, flex: 1 }}
        />
        <button onClick={check} disabled={loading} style={{ padding: '8px 16px' }}>
          {loading ? 'Checking…' : 'Check readiness'}
        </button>
      </div>
      {data && data.error && <p style={{ color: '#c9372c' }}>{data.error}</p>}
      {data && !data.error && (
        <div>
          <p style={{ fontSize: 20 }}>
            Verdict:{' '}
            <strong style={{ color: verdictColor(data.verdict) }}>{data.verdict}</strong>
            {'  '}· Score: <strong>{data.score}/100</strong>
          </p>
          <p>
            {data.totals.issues} issues · {data.totals.done} done · {data.totals.open} open ·{' '}
            {data.totals.blockers} blockers · {data.totals.stale} stale
          </p>
          <h3>Risks</h3>
          {data.risks.length === 0 ? (
            <p>No blockers found. 🎉</p>
          ) : (
            <table style={{ borderCollapse: 'collapse', width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Issue</th>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Severity</th>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Owner</th>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Why it matters</th>
                </tr>
              </thead>
              <tbody>
                {data.risks.map((r) => (
                  <tr key={r.key}>
                    <td>{r.key}</td>
                    <td>{r.severity}</td>
                    <td>{r.owner}</td>
                    <td>{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p style={{ color: '#666', fontSize: 13 }}>
            Ask the ShipReady agent in Rovo Chat for the full analysis, follow-up issues, and release notes.
          </p>
        </div>
      )}
    </div>
  );
}
