import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface StepState {
  label: string;
  status: 'waiting' | 'miss' | 'done';
  note: string;
}

const INITIAL_STEPS: StepState[] = [
  { label: 'Meridian Primary Index', status: 'waiting', note: 'waiting' },
  { label: 'Domain MX & Pattern Check', status: 'waiting', note: 'waiting' },
  { label: 'SMTP Handshake Verify', status: 'waiting', note: 'waiting' },
  { label: 'Fallback Provider B (Enrich)', status: 'waiting', note: 'waiting' },
];

export function EnrichPage() {
  const { chargeCredits, logActivity, toast } = useStore();
  const [name, setName] = useState('Rohan Kulkarni');
  const [domain, setDomain] = useState('kaveripay.io');
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState<StepState[]>(INITIAL_STEPS);
  const [result, setResult] = useState<string | null>(null);

  const runMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chargeCredits(1, `Waterfall match: ${name}`)) return;
    setRunning(true);
    setResult(null);
    setSteps(INITIAL_STEPS);
    const slug = name.toLowerCase().replace(/[^a-z\s]/g, '').trim().split(/\s+/).join('.');
    const cleanDomain = domain.trim().toLowerCase();

    const updates: Array<{ idx: number; delay: number; status: StepState['status']; note: string }> = [
      { idx: 0, delay: 260, status: 'miss', note: 'no direct hit' },
      { idx: 1, delay: 620, status: 'done', note: 'MX valid (Google Workspace)' },
      { idx: 2, delay: 980, status: 'done', note: '250 OK (verified deliverable)' },
      { idx: 3, delay: 1320, status: 'done', note: 'appended title & LinkedIn' },
    ];

    updates.forEach((u) => {
      setTimeout(() => {
        setSteps((prev) => prev.map((st, i) => (i === u.idx ? { ...st, status: u.status, note: u.note } : st)));
        if (u.idx === 3) {
          setRunning(false);
          setResult(`MATCHED: ${name} → ${slug}@${cleanDomain} | Confidence: 96% | Cost: 1 credit`);
          logActivity('API', `Waterfall enriched ${slug}@${cleanDomain}.`);
          toast(`Enriched ${slug}@${cleanDomain} (-1 credit)`);
        }
      }, u.delay);
    });
  };

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Waterfall Enrichment</h1>
          <span className="count-pill">SIMULATED PIPELINE</span>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="panel-card">
          <div className="panel-head">
            <span>SINGLE RECORD MATCH</span>
            <span>POST /api/v1/people/match</span>
          </div>
          <form className="panel-body stack-gap" onSubmit={runMatch}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="kpi-label">FULL NAME</span>
              <input className="input-sharp" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label style={{ display: 'grid', gap: 6 }}>
              <span className="kpi-label">COMPANY DOMAIN</span>
              <input className="input-sharp" value={domain} onChange={(e) => setDomain(e.target.value)} required />
            </label>
            <button type="submit" className="btn btn-olive" disabled={running}>
              <Sparkles size={14} /> {running ? 'Running waterfall...' : 'Run waterfall match (1 cr)'}
            </button>
          </form>
        </div>

        <div className="panel-card">
          <div className="panel-head">
            <span>PROVIDER WATERFALL</span>
            <span>{running ? 'RUNNING' : result ? 'MATCHED' : 'IDLE'}</span>
          </div>
          <div className="panel-body stack-gap">
            {steps.map((st, idx) => (
              <div key={st.label} className={`wf-step ${st.status === 'done' ? 'is-done' : st.status === 'miss' ? 'is-miss' : ''}`}>
                <span className="mono muted">0{idx + 1}</span>
                <strong>{st.label}</strong>
                <span className="mono muted" style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>{st.note}</span>
              </div>
            ))}
            {result && (
              <div className="mono" style={{ border: '1px solid var(--c-olive)', background: 'var(--c-olive-tint)', padding: 10, fontSize: '0.75rem' }}>
                {result}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head">
          <span>BATCH CSV ENRICHMENT ARCHITECTURE</span>
          <span>PREVIEW</span>
        </div>
        <div className="table-wrap" style={{ border: 0 }}>
          <table className="data-table">
            <thead>
              <tr><th>Input Row</th><th>Primary DB</th><th>MX / SMTP</th><th>Fallback API</th><th>Final Output</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>A. Mehta, finstack.io</td>
                <td><span className="tag tag-high">HIT</span></td>
                <td><span className="tag tag-high">250 OK</span></td>
                <td><span className="tag">SKIPPED</span></td>
                <td className="mono">a.mehta@finstack.io</td>
              </tr>
              <tr>
                <td>K. Lindqvist, nordicops.se</td>
                <td><span className="tag tag-med">MISS</span></td>
                <td><span className="tag tag-high">MX VALID</span></td>
                <td><span className="tag tag-high">HIT</span></td>
                <td className="mono">k.lindqvist@nordicops.se</td>
              </tr>
              <tr>
                <td>D. Park, stealth-example.ai</td>
                <td><span className="tag tag-med">MISS</span></td>
                <td><span className="tag tag-bad">NO MX</span></td>
                <td><span className="tag tag-bad">MISS</span></td>
                <td className="mono muted">0 credits charged</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
