import { useState } from 'react';
import { X, Mail, Phone, Building2, Send, CheckCircle2 } from 'lucide-react';
import { maskEmail, useStore } from '../context/StoreContext';

export function ContactDrawer() {
  const {
    activePerson,
    setActivePerson,
    companyMap,
    revealedEmails,
    revealedMobiles,
    revealEmail,
    revealMobile,
    sequences,
    enrollInSequence,
    lists,
    addToList,
    toast,
    logActivity,
  } = useStore();

  const [tab, setTab] = useState<'overview' | 'company' | 'compose'>('overview');
  const [subject, setSubject] = useState('Quick note on GTM data hygiene');
  const [body, setBody] = useState('');

  if (!activePerson) return null;
  const company = companyMap.get(activePerson.companyId);
  const emailOpen = revealedEmails.has(activePerson.id);
  const mobileOpen = revealedMobiles.has(activePerson.id);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    logActivity('SEQ', `Sent quick email to ${activePerson.name}.`);
    toast(`Queued email to ${activePerson.name}`);
    setBody('');
    setTab('overview');
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={() => setActivePerson(null)} />
      <aside className="drawer" aria-label="Contact details">
        <div className="drawer-head">
          <div>
            <h2>{activePerson.name}</h2>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.82rem' }}>
              {activePerson.title} at <strong>{company?.name}</strong>
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            aria-label="Close drawer"
            onClick={() => setActivePerson(null)}
          >
            <X size={14} />
          </button>
        </div>

        <div className="drawer-tabs">
          <button
            type="button"
            className={`drawer-tab ${tab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`drawer-tab ${tab === 'company' ? 'is-active' : ''}`}
            onClick={() => setTab('company')}
          >
            Company
          </button>
          <button
            type="button"
            className={`drawer-tab ${tab === 'compose' ? 'is-active' : ''}`}
            onClick={() => setTab('compose')}
          >
            Email
          </button>
        </div>

        <div className="drawer-body">
          {tab === 'overview' && (
            <>
              <div className="drawer-box">
                <span className="kpi-label">VERIFIED CONTACT CHANNELS</span>
                <div className="kv-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Mail size={14} /> Email
                  </span>
                  {emailOpen ? (
                    <span className="mono" style={{ fontSize: '0.78rem' }}>{activePerson.email}</span>
                  ) : (
                    <button type="button" className="reveal-btn" onClick={() => revealEmail(activePerson.id)}>
                      Reveal (1 cr)
                    </button>
                  )}
                </div>
                <div className="kv-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Phone size={14} /> Mobile
                  </span>
                  {mobileOpen ? (
                    <span className="mono" style={{ fontSize: '0.78rem' }}>{activePerson.mobile}</span>
                  ) : (
                    <button type="button" className="reveal-btn" onClick={() => revealMobile(activePerson.id)}>
                      Reveal (8 cr)
                    </button>
                  )}
                </div>
                <div className="kv-row">
                  <span>Status</span>
                  <span className={`tag ${activePerson.status === 'Verified' ? 'tag-high' : 'tag-med'}`}>
                    {activePerson.status}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Buying signal</span>
                  <span style={{ fontSize: '0.78rem', textAlign: 'right' }}>{activePerson.lastSignal}</span>
                </div>
              </div>

              <div className="drawer-box">
                <span className="kpi-label">QUICK ACTIONS</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {sequences[0] && (
                    <button
                      type="button"
                      className="btn btn-olive btn-sm"
                      onClick={() => enrollInSequence(sequences[0].id, [activePerson.id])}
                    >
                      <CheckCircle2 size={13} /> Enroll in sequence
                    </button>
                  )}
                  {lists[0] && (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => addToList(lists[0].id, [activePerson.id])}
                    >
                      Save to {lists[0].name}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {tab === 'company' && company && (
            <div className="drawer-box">
              <span className="kpi-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Building2 size={13} /> ACCOUNT INTELLIGENCE
              </span>
              <div className="kv-row"><span>Company</span><strong>{company.name}</strong></div>
              <div className="kv-row"><span>Domain</span><span className="mono">{company.domain}</span></div>
              <div className="kv-row"><span>Industry</span><span>{company.industry}</span></div>
              <div className="kv-row"><span>Headcount</span><span className="mono tabular">{company.employees}</span></div>
              <div className="kv-row"><span>Revenue</span><span className="mono tabular">{company.revenue}</span></div>
              <div className="kv-row"><span>Funding</span><span className="mono">{company.funding}</span></div>
              <div className="kv-row"><span>Intent Score</span><span className="tag tag-high tabular">{company.intentScore}/100</span></div>
              <div style={{ paddingTop: 8 }}>
                <span className="kpi-label" style={{ display: 'block', marginBottom: 6 }}>TECH STACK</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {company.stack.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'compose' && (
            <form onSubmit={handleSend} className="drawer-box">
              <span className="kpi-label">SEND TO {emailOpen ? activePerson.email : maskEmail(activePerson.email)}</span>
              <input
                className="input-sharp"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
              <textarea
                className="textarea-sharp"
                rows={6}
                placeholder={`Hi ${activePerson.name.split(' ')[0]}, noticed ${activePerson.lastSignal.toLowerCase()}...`}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-olive btn-sm">
                <Send size={13} /> Queue email
              </button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
