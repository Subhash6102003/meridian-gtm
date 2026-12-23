import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare, Square, Calendar, ShieldCheck, ArrowRight, Play, Pause } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { DealCard } from '../context/StoreContext';

export function EmailsPage() {
  const { people, toast } = useStore();
  const [filter, setFilter] = useState<'All' | 'Sent' | 'Replied' | 'Scheduled'>('All');
  const rows = people.slice(0, 6).map((p, i) => ({
    id: p.id,
    to: p.name,
    subject: i % 2 === 0 ? 'Quick note on GTM data hygiene' : 'Following up on RevOps hiring',
    status: i === 0 || i === 3 ? 'Replied' : i === 4 ? 'Scheduled' : 'Sent',
    when: i === 4 ? 'Tomorrow 9:30am' : `${i + 1}h ago`,
  })).filter((r) => filter === 'All' || r.status === filter);

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Emails</h1><span className="count-pill tabular">{rows.length} threads</span></div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['All', 'Sent', 'Replied', 'Scheduled'] as const).map((f) => (
            <button key={f} type="button" className={`btn btn-sm ${filter === f ? 'btn-olive' : 'btn-outline'}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Recipient</th><th>Subject</th><th>Status</th><th>Time</th><th /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.to}</strong></td>
                <td>{r.subject}</td>
                <td><span className={`tag ${r.status === 'Replied' ? 'tag-high' : r.status === 'Scheduled' ? 'tag-med' : ''}`}>{r.status}</span></td>
                <td className="mono muted">{r.when}</td>
                <td style={{ textAlign: 'right' }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => toast(`Opened thread with ${r.to}`)}>Open</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TasksPage() {
  const { tasks, toggleTask } = useStore();
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Tasks</h1><span className="count-pill tabular">{tasks.filter((t) => !t.done).length} open</span></div>
      </div>
      <div className="panel-card">
        <div className="panel-body">
          {tasks.map((t) => (
            <div key={t.id} className="kv-row">
              <button type="button" onClick={() => toggleTask(t.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, border: 0, background: 'transparent', cursor: 'pointer', color: 'var(--c-ink)', padding: 0 }}>
                {t.done ? <CheckSquare size={16} className="olive-text" /> : <Square size={16} className="muted" />}
                <span style={{ textDecoration: t.done ? 'line-through' : 'none', opacity: t.done ? 0.55 : 1 }}>{t.title}</span>
              </button>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="tag">{t.type}</span>
                <span className="mono muted" style={{ fontSize: '0.72rem' }}>{t.due}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MeetingsPage() {
  const { toast } = useStore();
  const upcoming = [
    { id: 'm1', title: 'Discovery — Northstar Ops (Marcus Chen)', when: 'Thu, Dec 24 • 10:00 AM PT', link: 'cal.meridian.io/subhash/demo' },
    { id: 'm2', title: 'Waterfall API Review — Kaveri Pay', when: 'Fri, Dec 25 • 3:30 PM IST', link: 'cal.meridian.io/subhash/tech' },
  ];
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Meetings</h1><span className="count-pill tabular">{upcoming.length} booked</span></div>
        <button type="button" className="btn btn-olive btn-sm" onClick={() => toast('Copied booking link: cal.meridian.io/subhash/demo')}>Copy booking link</button>
      </div>
      <div className="stack-gap">
        {upcoming.map((m) => (
          <div key={m.id} className="panel-card">
            <div className="panel-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Calendar size={18} className="olive-text" />
                <div><strong>{m.title}</strong><span className="cell-sub mono">{m.when}</span></div>
              </div>
              <span className="tag tag-high">{m.link}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ConversationsPage() {
  const recs = [
    { id: 'r1', title: 'Marcus Chen — Intro Call', dur: '03:34', sentiment: 'Positive', snippet: '“We lose ~18% of outbound volume to stale titles every quarter…”' },
    { id: 'r2', title: 'Siddharth Verma — Pricing Walkthrough', dur: '02:08', sentiment: 'Neutral', snippet: '“Send over the waterfall fallback benchmark vs single-provider tools.”' },
  ];
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Conversations</h1><span className="count-pill tabular">{recs.length} recordings</span></div>
      </div>
      <div className="stack-gap">
        {recs.map((r) => (
          <div key={r.id} className="panel-card">
            <div className="panel-head"><span>{r.title}</span><span>{r.dur} &bull; {r.sentiment}</span></div>
            <div className="panel-body"><p style={{ margin: 0, fontSize: '0.9rem' }}>{r.snippet}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DealsPage() {
  const { deals, advanceDeal } = useStore();
  const stages: DealCard['stage'][] = ['Discovery', 'Demo', 'Proposal', 'Closed Won'];
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Deals Pipeline</h1>
          <span className="count-pill tabular">
            ${deals.reduce((a, d) => a + d.value, 0).toLocaleString()} total
          </span>
        </div>
      </div>
      <div className="kanban-grid">
        {stages.map((stage) => {
          const items = deals.filter((d) => d.stage === stage);
          const sum = items.reduce((a, d) => a + d.value, 0);
          return (
            <div key={stage} className="kanban-col">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }} className="mono">
                <strong>{stage.toUpperCase()}</strong>
                <span className="muted tabular">${sum.toLocaleString()}</span>
              </div>
              {items.map((d) => (
                <article key={d.id} className="deal-card">
                  <strong>{d.name}</strong>
                  <span className="cell-sub">{d.company} &bull; {d.owner}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                    <span className="mono olive-text tabular" style={{ fontWeight: 700 }}>${d.value.toLocaleString()}</span>
                    {stage !== 'Closed Won' && (
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => advanceDeal(d.id)}>
                        Advance <ArrowRight size={11} />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WorkflowsPage() {
  const { workflows, toggleWorkflow } = useStore();
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Workflows &amp; Plays</h1><span className="count-pill tabular">{workflows.filter((w) => w.enabled).length} active</span></div>
      </div>
      <div className="stack-gap">
        {workflows.map((w) => (
          <div key={w.id} className="panel-card">
            <div className="panel-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <h3>{w.name}</h3>
                  <span className={`tag ${w.enabled ? 'tag-high' : ''}`}>{w.enabled ? 'ACTIVE' : 'PAUSED'}</span>
                </div>
                <span className="cell-sub mono">IF {w.trigger} → THEN {w.action} &bull; {w.runs} runs</span>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => toggleWorkflow(w.id)}>
                {w.enabled ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Enable</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WebsiteVisitorsPage() {
  const visitors = [
    { company: 'Kaveri Pay', pages: '/pricing, /api', score: 94, when: '12 min ago' },
    { company: 'Northstar Ops', pages: '/enrich, /security', score: 91, when: '48 min ago' },
    { company: 'Fieldwork AI', pages: '/pricing, /dialer', score: 88, when: '2h ago' },
  ];
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Website visitors</h1><span className="count-pill tabular">{visitors.length} deanonymized</span></div>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Company</th><th>Pages Viewed</th><th>Intent Score</th><th>Last Seen</th></tr></thead>
          <tbody>
            {visitors.map((v) => (
              <tr key={v.company}>
                <td><strong>{v.company}</strong></td>
                <td className="mono">{v.pages}</td>
                <td><span className="tag tag-high tabular">{v.score}/100</span></td>
                <td className="mono muted">{v.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function FormsPage() {
  const { toast } = useStore();
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Inbound Forms</h1><span className="count-pill">2 live</span></div>
        <button type="button" className="btn btn-olive btn-sm" onClick={() => toast('Copied embed script snippet')}>Copy embed snippet</button>
      </div>
      <div className="grid-2">
        <div className="panel-card">
          <div className="panel-head"><span>GET A DEMO FORM</span><span className="tag tag-high">ACTIVE</span></div>
          <div className="panel-body"><strong className="tabular">184 submissions</strong><span className="cell-sub">Auto-enriches work email &amp; routes to owner</span></div>
        </div>
        <div className="panel-card">
          <div className="panel-head"><span>PRICING CALCULATOR LEAD</span><span className="tag tag-high">ACTIVE</span></div>
          <div className="panel-body"><strong className="tabular">79 submissions</strong><span className="cell-sub">Enrolls high-fit leads into Q4 sequence</span></div>
        </div>
      </div>
    </div>
  );
}

export function EmailHealthPage() {
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Email setup and health</h1><span className="tag tag-high">HEALTHY</span></div>
      </div>
      <div className="grid-3">
        {[
          { label: 'SPF RECORD', val: 'PASS', sub: 'Authorized Google & SES senders' },
          { label: 'DKIM SIGNATURE', val: 'PASS (2048-bit)', sub: 'Selector: meridian._domainkey' },
          { label: 'DMARC POLICY', val: 'p=quarantine', sub: 'Zero spoofing alerts last 30d' },
        ].map((c) => (
          <div key={c.label} className="panel-card">
            <div className="panel-body stack-gap">
              <ShieldCheck size={18} className="olive-text" />
              <span className="kpi-label">{c.label}</span>
              <strong className="olive-text">{c.val}</strong>
              <span className="muted" style={{ fontSize: '0.78rem' }}>{c.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function UpgradePage() {
  const { topUpCredits } = useStore();
  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row"><h1>Upgrade Plan</h1><span className="count-pill">DEMO BILLING</span></div>
      </div>
      <div className="grid-3">
        {[
          { name: 'Basic', price: '$49/mo', cr: '2,500 credits', add: 2500 },
          { name: 'Professional', price: '$79/mo', cr: '4,000 credits', add: 4000 },
          { name: 'Organization', price: '$119/mo', cr: '10,000 credits', add: 10000 },
        ].map((p) => (
          <div key={p.name} className="panel-card">
            <div className="panel-body stack-gap">
              <h2>{p.name}</h2>
              <span className="price-num tabular">{p.price}</span>
              <span className="mono olive-text">{p.cr}</span>
              <button type="button" className="btn btn-olive btn-sm" onClick={() => topUpCredits(p.add, `Simulated ${p.name} upgrade`)}>
                Select {p.name}
              </button>
              <Link to="/pricing" className="link-btn">Compare full matrix &rarr;</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
