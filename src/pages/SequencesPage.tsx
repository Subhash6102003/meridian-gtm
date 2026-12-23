import { useState } from 'react';
import { Plus, Play, Pause, ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function SequencesPage() {
  const { sequences, toggleSequence, createSequence } = useStore();
  const [expanded, setExpanded] = useState<string>(sequences[0]?.id || '');
  const [newName, setNewName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    createSequence(newName.trim());
    setNewName('');
  };

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Sequences</h1>
          <span className="count-pill tabular">{sequences.length} cadences</span>
        </div>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: 8 }}>
          <input className="input-sharp" placeholder="New sequence name..." value={newName} onChange={(e) => setNewName(e.target.value)} required />
          <button type="submit" className="btn btn-olive btn-sm">
            <Plus size={13} /> New sequence
          </button>
        </form>
      </div>

      <div className="stack-gap">
        {sequences.map((s) => {
          const isOpen = expanded === s.id;
          const active = s.status === 'Active';
          return (
            <article key={s.id} className="panel-card">
              <div className="panel-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h2>{s.name}</h2>
                      <span className={`tag ${active ? 'tag-high' : ''}`}>{s.status.toUpperCase()}</span>
                    </div>
                    <span className="muted mono" style={{ fontSize: '0.72rem' }}>
                      {s.steps.length} steps &bull; {s.enrolled} enrolled &bull; {s.replied} replied
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <div className="mono tabular" style={{ fontSize: '0.8rem' }}>
                      <strong>{s.openRate}</strong> <span className="muted">open</span>
                    </div>
                    <div className="mono tabular" style={{ fontSize: '0.8rem' }}>
                      <strong>{s.replyRate}</strong> <span className="muted">reply</span>
                    </div>
                    <div className="mono tabular" style={{ fontSize: '0.8rem' }}>
                      <strong>{s.bounceRate}</strong> <span className="muted">bounce</span>
                    </div>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => toggleSequence(s.id)}>
                      {active ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Resume</>}
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setExpanded(isOpen ? '' : s.id)}>
                      {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />} Steps
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="seq-steps">
                    {s.steps.map((st) => (
                      <div key={st.id} className="seq-step">
                        <span className="mono muted">0{st.order}</span>
                        <span className={`tag ${st.channel === 'Email' ? 'tag-high' : st.channel === 'Call' ? 'tag-med' : ''}`}>
                          {st.channel}
                        </span>
                        <div>
                          <strong>{st.title}</strong>
                          <span className="cell-sub">{st.detail}</span>
                        </div>
                        <span className="mono muted" style={{ fontSize: '0.72rem' }}>
                          {st.delay}{st.openRate ? ` • ${st.openRate} open` : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
