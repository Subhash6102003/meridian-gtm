import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import type { EmailStatus, Seniority } from '../types';

const SENIORITIES: Seniority[] = ['C-Suite', 'VP', 'Head', 'Director', 'Manager'];
const INDUSTRIES = ['SaaS', 'Fintech', 'AI Infra', 'HealthTech', 'Logistics'];
const LOCATIONS = ['United States', 'India', 'United Kingdom', 'Germany', 'Singapore'];
const STATUSES: EmailStatus[] = ['Verified', 'Catch-all', 'Unverified'];

function toggleSet<T>(set: Set<T>, val: T): Set<T> {
  const next = new Set(set);
  if (next.has(val)) next.delete(val);
  else next.add(val);
  return next;
}

export function PeoplePage() {
  const {
    people,
    companyMap,
    query,
    setQuery,
    revealedEmails,
    revealedMobiles,
    revealEmail,
    revealMobile,
    setActivePerson,
    lists,
    addToList,
    sequences,
    enrollInSequence,
    exportCSV,
  } = useStore();

  const [seniority, setSeniority] = useState<Set<Seniority>>(new Set());
  const [industry, setIndustry] = useState<Set<string>>(new Set());
  const [location, setLocation] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<Set<EmailStatus>>(new Set());
  const [intentOnly, setIntentOnly] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return people.filter((p) => {
      const c = companyMap.get(p.companyId);
      if (seniority.size && !seniority.has(p.seniority)) return false;
      if (industry.size && (!c || !industry.has(c.industry))) return false;
      if (location.size && !location.has(p.location)) return false;
      if (status.size && !status.has(p.status)) return false;
      if (intentOnly && p.intent !== 'High') return false;
      if (q) {
        const hay = `${p.name} ${p.title} ${c?.name || ''} ${c?.domain || ''} ${p.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [people, companyMap, query, seniority, industry, location, status, intentOnly]);

  const clearAll = () => {
    setSeniority(new Set());
    setIndustry(new Set());
    setLocation(new Set());
    setStatus(new Set());
    setIntentOnly(false);
    setQuery('');
  };

  const toggleAll = (checked: boolean) => {
    if (checked) setSelected(new Set(filtered.map((p) => p.id)));
    else setSelected(new Set());
  };

  const bulkReveal = () => {
    for (const id of selected) revealEmail(id);
  };

  return (
    <div className="split-search">
      <aside className="filter-pane" aria-label="People filters">
        <div className="filter-head">
          <span>FILTERS</span>
          <button type="button" className="link-btn" onClick={clearAll}>Clear all</button>
        </div>

        <div className="filter-group">
          <span className="filter-label">Seniority</span>
          <div className="check-list">
            {SENIORITIES.map((s) => (
              <label key={s} className="check-item">
                <input type="checkbox" checked={seniority.has(s)} onChange={() => setSeniority((p) => toggleSet(p, s))} />
                {s}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Industry</span>
          <div className="check-list">
            {INDUSTRIES.map((i) => (
              <label key={i} className="check-item">
                <input type="checkbox" checked={industry.has(i)} onChange={() => setIndustry((p) => toggleSet(p, i))} />
                {i}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Location</span>
          <div className="check-list">
            {LOCATIONS.map((loc) => (
              <label key={loc} className="check-item">
                <input type="checkbox" checked={location.has(loc)} onChange={() => setLocation((p) => toggleSet(p, loc))} />
                {loc}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Email status</span>
          <div className="check-list">
            {STATUSES.map((st) => (
              <label key={st} className="check-item">
                <input type="checkbox" checked={status.has(st)} onChange={() => setStatus((p) => toggleSet(p, st))} />
                {st}
              </label>
            ))}
          </div>
        </div>

        <div className="filter-group" style={{ paddingTop: 8, borderTop: '1px solid var(--c-border)' }}>
          <label className="check-item" style={{ fontWeight: 600, color: 'var(--c-ink)' }}>
            <input type="checkbox" checked={intentOnly} onChange={(e) => setIntentOnly(e.target.checked)} />
            High buying intent only
          </label>
        </div>
      </aside>

      <div className="page-pad" style={{ minWidth: 0 }}>
        <div className="page-head">
          <div className="page-title-row">
            <h1>People Search</h1>
            <span className="count-pill tabular">{filtered.length} matched</span>
          </div>

          {selected.size > 0 && (
            <div className="bulk-bar">
              <span className="mono tabular"><strong>{selected.size}</strong> selected</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={bulkReveal}>Reveal emails</button>
              {lists[0] && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => addToList(lists[0].id, Array.from(selected))}>
                  Save to list
                </button>
              )}
              {sequences[0] && (
                <button type="button" className="btn btn-olive btn-sm" onClick={() => enrollInSequence(sequences[0].id, Array.from(selected))}>
                  Add to sequence
                </button>
              )}
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => exportCSV(filtered.filter((p) => selected.has(p.id)), 'selected-leads.csv')}
              >
                CSV
              </button>
            </div>
          )}
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 34 }}>
                  <input
                    type="checkbox"
                    aria-label="Select all contacts"
                    checked={filtered.length > 0 && selected.size === filtered.length}
                    onChange={(e) => toggleAll(e.target.checked)}
                  />
                </th>
                <th>Contact</th>
                <th>Company</th>
                <th>Email (1 cr)</th>
                <th>Mobile (8 cr)</th>
                <th>Location</th>
                <th>Intent</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const c = companyMap.get(p.companyId);
                const eOpen = revealedEmails.has(p.id);
                const mOpen = revealedMobiles.has(p.id);
                const intentCls = p.intent === 'High' ? 'tag-high' : p.intent === 'Medium' ? 'tag-med' : '';
                return (
                  <tr key={p.id} onClick={() => setActivePerson(p)}>
                    <td onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected.has(p.id)}
                        onChange={() => setSelected((prev) => toggleSet(prev, p.id))}
                      />
                    </td>
                    <td>
                      <span className="cell-primary">{p.name}</span>
                      <span className="cell-sub">{p.title}</span>
                    </td>
                    <td>
                      <span className="cell-primary">{c?.name}</span>
                      <span className="cell-sub mono">{c?.domain} &bull; {c?.industry}</span>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {eOpen ? (
                        <span className="mono" style={{ fontSize: '0.75rem' }}>{p.email}</span>
                      ) : (
                        <button type="button" className="reveal-btn" onClick={() => revealEmail(p.id)}>
                          Reveal email
                        </button>
                      )}
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {mOpen ? (
                        <span className="mono" style={{ fontSize: '0.75rem' }}>{p.mobile}</span>
                      ) : (
                        <button type="button" className="reveal-btn" onClick={() => revealMobile(p.id)}>
                          Reveal (8 cr)
                        </button>
                      )}
                    </td>
                    <td>{p.location}</td>
                    <td><span className={`tag ${intentCls}`}>{p.intent}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
