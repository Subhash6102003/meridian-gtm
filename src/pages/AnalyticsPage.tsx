import { useStore } from '../context/StoreContext';

export function AnalyticsPage() {
  const { people, sequences, calls } = useStore();

  const funnel = [
    { label: 'Contacts Indexed', value: people.length, pct: 100 },
    { label: 'Enrolled in Sequences', value: sequences.reduce((a, s) => a + s.enrolled, 0), pct: 74 },
    { label: 'Emails Opened', value: 41, pct: 49 },
    { label: 'Replies Received', value: sequences.reduce((a, s) => a + s.replied, 0), pct: 18 },
    { label: 'Calls / Meetings Booked', value: calls.length, pct: 11 },
  ];

  const bySeniority = [
    { role: 'C-Suite', rate: '16.2%', width: 82 },
    { role: 'VP', rate: '13.8%', width: 70 },
    { role: 'Head', rate: '11.4%', width: 58 },
    { role: 'Director', rate: '9.1%', width: 46 },
    { role: 'Manager', rate: '6.4%', width: 32 },
  ];

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Analytics &amp; Deliverability</h1>
          <span className="count-pill">LAST 30 DAYS</span>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="panel-card">
          <div className="panel-head"><span>OUTBOUND CONVERSION FUNNEL</span><span>DEMO METRICS</span></div>
          <div className="panel-body stack-gap">
            {funnel.map((f) => (
              <div key={f.label} style={{ display: 'grid', gap: 5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>{f.label}</span>
                  <strong className="mono tabular">{f.value}</strong>
                </div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${f.pct}%` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-head"><span>REPLY RATE BY SENIORITY</span><span>BENCHMARK</span></div>
          <div className="panel-body stack-gap">
            {bySeniority.map((r) => (
              <div key={r.role} style={{ display: 'grid', gap: 5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <span>{r.role}</span>
                  <strong className="mono tabular">{r.rate}</strong>
                </div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${r.width}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head"><span>SENDING DOMAIN DELIVERABILITY HEALTH</span><span>ALL CHECKS GREEN</span></div>
        <div className="panel-body grid-3">
          <div className="drawer-box">
            <span className="kpi-label">SPF / DKIM / DMARC</span>
            <strong className="olive-text">PASS &bull; 100%</strong>
            <span className="muted" style={{ fontSize: '0.78rem' }}>mail.meridian-demo.io authenticated</span>
          </div>
          <div className="drawer-box">
            <span className="kpi-label">HARD BOUNCE RATE</span>
            <strong className="tabular">0.6%</strong>
            <span className="muted" style={{ fontSize: '0.78rem' }}>Target threshold &lt; 2.0%</span>
          </div>
          <div className="drawer-box">
            <span className="kpi-label">DAILY SEND PACING</span>
            <strong className="tabular">142 / 250</strong>
            <span className="muted" style={{ fontSize: '0.78rem' }}>Warmup-safe throttling active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
