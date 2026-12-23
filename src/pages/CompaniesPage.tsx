import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';

export function CompaniesPage() {
  const { companies, people, query, setActivePerson } = useStore();
  const [industry, setIndustry] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      if (industry !== 'All' && c.industry !== industry) return false;
      if (q && !`${c.name} ${c.domain} ${c.industry} ${c.stack.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [companies, query, industry]);

  const industries = ['All', 'SaaS', 'Fintech', 'AI Infra', 'HealthTech', 'Logistics'];

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Companies</h1>
          <span className="count-pill tabular">{filtered.length} accounts</span>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              className={`btn btn-sm ${industry === ind ? 'btn-olive' : 'btn-outline'}`}
              onClick={() => setIndustry(ind)}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Account</th>
              <th>Industry</th>
              <th>Employees</th>
              <th>Revenue</th>
              <th>Funding</th>
              <th>Tech Stack</th>
              <th>Intent Signal</th>
              <th>Contacts</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const members = people.filter((p) => p.companyId === c.id);
              const cls = c.intent === 'High' ? 'tag-high' : c.intent === 'Medium' ? 'tag-med' : '';
              return (
                <tr key={c.id} onClick={() => members[0] && setActivePerson(members[0])}>
                  <td>
                    <span className="cell-primary">{c.name}</span>
                    <span className="cell-sub mono">{c.domain}</span>
                  </td>
                  <td>{c.industry}</td>
                  <td className="mono tabular">{c.employees}</td>
                  <td className="mono tabular">{c.revenue}</td>
                  <td className="mono">{c.funding}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {c.stack.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`tag ${cls} tabular`}>{c.intentScore}</span>
                    <span className="cell-sub">{c.signal}</span>
                  </td>
                  <td className="mono tabular">{members.length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
