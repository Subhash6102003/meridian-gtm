import { useState } from 'react';
import { Download, Trash2, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ListsPage() {
  const { lists, people, companyMap, createList, deleteList, removeFromList, exportCSV, setActivePerson } = useStore();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [selectedId, setSelectedId] = useState<string>(lists[0]?.id || '');

  const activeList = lists.find((l) => l.id === selectedId) || lists[0];
  const members = activeList ? people.filter((p) => activeList.contactIds.includes(p.id)) : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createList(name.trim(), desc.trim());
    setName('');
    setDesc('');
  };

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Saved Lists</h1>
          <span className="count-pill tabular">{lists.length} lists</span>
        </div>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input className="input-sharp" placeholder="New list name..." value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="input-sharp" placeholder="Short description" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <button type="submit" className="btn btn-olive btn-sm">
            <Plus size={13} /> Create list
          </button>
        </form>
      </div>

      <div className="grid-3" style={{ marginBottom: 18 }}>
        {lists.map((l) => (
          <article
            key={l.id}
            className="panel-card"
            style={{
              cursor: 'pointer',
              borderColor: activeList?.id === l.id ? 'var(--c-olive)' : 'var(--c-border-strong)',
              boxShadow: activeList?.id === l.id ? '3px 3px 0 var(--c-olive-tint)' : 'none',
            }}
            onClick={() => setSelectedId(l.id)}
          >
            <div className="panel-head">
              <span>{l.createdAt}</span>
              <span className="tabular">{l.contactIds.length} contacts</span>
            </div>
            <div className="panel-body">
              <h2 style={{ marginBottom: 6 }}>{l.name}</h2>
              <p className="muted" style={{ margin: '0 0 12px', fontSize: '0.82rem' }}>{l.description}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    const subset = people.filter((p) => l.contactIds.includes(p.id));
                    exportCSV(subset, `${l.name.toLowerCase().replace(/\s+/g, '-')}.csv`);
                  }}
                >
                  <Download size={12} /> CSV
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteList(l.id);
                  }}
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeList && (
        <div className="panel-card">
          <div className="panel-head">
            <span>LIST MEMBERS &bull; {activeList.name.toUpperCase()}</span>
            <span className="tabular">{members.length} rows</span>
          </div>
          <div className="table-wrap" style={{ border: 0 }}>
            <table className="data-table">
              <thead>
                <tr><th>Name</th><th>Company</th><th>Location</th><th>Intent</th><th /></tr>
              </thead>
              <tbody>
                {members.length === 0 ? (
                  <tr><td colSpan={5} className="muted">No contacts in this list yet. Add rows from People Search.</td></tr>
                ) : (
                  members.map((p) => (
                    <tr key={p.id} onClick={() => setActivePerson(p)}>
                      <td><span className="cell-primary">{p.name}</span><span className="cell-sub">{p.title}</span></td>
                      <td>{companyMap.get(p.companyId)?.name}</td>
                      <td>{p.location}</td>
                      <td><span className={`tag ${p.intent === 'High' ? 'tag-high' : 'tag-med'}`}>{p.intent}</span></td>
                      <td onClick={(e) => e.stopPropagation()} style={{ textAlign: 'right' }}>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => removeFromList(activeList.id, p.id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
