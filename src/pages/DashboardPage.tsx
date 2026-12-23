import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Repeat2, PhoneCall } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function DashboardPage() {
  const { people, companies, revealedEmails, sequences, credits, activity, calls } = useStore();
  const activeSeqs = sequences.filter((s) => s.status === 'Active').length;
  const highIntentCompanies = companies.filter((c) => c.intent === 'High');

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Command Center</h1>
          <span className="count-pill">PITCH READY &bull; V2</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/people" className="btn btn-outline btn-sm">
            <Users size={13} /> Prospecting
          </Link>
          <Link to="/enrich" className="btn btn-olive btn-sm">
            <Sparkles size={13} /> Run Waterfall
          </Link>
        </div>
      </div>

      <div className="kpi-strip">
        <article className="kpi-box">
          <span className="kpi-label">INDEXED CONTACTS</span>
          <strong className="tabular">{people.length}</strong>
          <span className="kpi-sub">{companies.length} target accounts</span>
        </article>
        <article className="kpi-box">
          <span className="kpi-label">EMAILS REVEALED</span>
          <strong className="tabular">{revealedEmails.size}</strong>
          <span className="kpi-sub">1 credit per verified hit</span>
        </article>
        <article className="kpi-box">
          <span className="kpi-label">ACTIVE SEQUENCES</span>
          <strong className="tabular">{activeSeqs}</strong>
          <span className="kpi-sub">{calls.length} logged calls</span>
        </article>
        <article className="kpi-box">
          <span className="kpi-label">CREDIT WALLET</span>
          <strong className="tabular">{credits.toLocaleString()}</strong>
          <span className="kpi-sub">Atomic shared ledger</span>
        </article>
      </div>

      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div className="panel-card">
          <div className="panel-head">
            <span>HIGH-INTENT ACCOUNTS</span>
            <Link to="/companies" className="link-btn">View all &rarr;</Link>
          </div>
          <div className="panel-body">
            {highIntentCompanies.map((c) => (
              <div className="kv-row" key={c.id}>
                <div>
                  <strong>{c.name}</strong>
                  <span className="cell-sub">{c.signal}</span>
                </div>
                <span className="tag tag-high tabular">{c.intentScore}/100</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-head">
            <span>LIVE WORKSPACE ACTIVITY</span>
            <span>REAL-TIME</span>
          </div>
          <div className="panel-body">
            <ul className="activity-list">
              {activity.slice(0, 7).map((item) => (
                <li key={item.id}>
                  <span className="activity-tag">{item.tag}</span>
                  <span>{item.text}</span>
                  <span className="muted">{item.at}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid-3">
        <Link to="/people" className="panel-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="panel-head"><span>MODULE 01</span><Users size={13} /></div>
          <div className="panel-body">
            <h3>People Search &amp; Filters</h3>
            <p className="muted" style={{ fontSize: '0.82rem', margin: '6px 0 10px' }}>
              Multi-faceted Boolean filtering, credit-gated reveals, bulk lists, and slide-out inspector.
            </p>
            <span className="olive-text mono" style={{ fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Open search <ArrowRight size={12} />
            </span>
          </div>
        </Link>

        <Link to="/sequences" className="panel-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="panel-head"><span>MODULE 02</span><Repeat2 size={13} /></div>
          <div className="panel-body">
            <h3>Multichannel Sequences</h3>
            <p className="muted" style={{ fontSize: '0.82rem', margin: '6px 0 10px' }}>
              Automated email, wait branches, LinkedIn tasks, and dialer call steps with live metrics.
            </p>
            <span className="olive-text mono" style={{ fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Manage cadences <ArrowRight size={12} />
            </span>
          </div>
        </Link>

        <Link to="/dialer" className="panel-card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="panel-head"><span>MODULE 03</span><PhoneCall size={13} /></div>
          <div className="panel-body">
            <h3>Cloud Dialer Queue</h3>
            <p className="muted" style={{ fontSize: '0.82rem', margin: '6px 0 10px' }}>
              Click-to-call console with live timer, outcome logging, and next-contact auto-advance.
            </p>
            <span className="olive-text mono" style={{ fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              Launch dialer <ArrowRight size={12} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
