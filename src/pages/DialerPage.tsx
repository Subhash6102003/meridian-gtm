import { useEffect, useState } from 'react';
import { Phone, PhoneOff, Mic, MicOff } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CallLog } from '../types';

function fmtTimer(sec: number) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function DialerPage() {
  const { people, companyMap, calls, logCall, revealedMobiles, revealMobile } = useStore();
  const [queueIdx, setQueueIdx] = useState(0);
  const [inCall, setInCall] = useState(false);
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [note, setNote] = useState('');

  const current = people[queueIdx] || people[0];
  const comp = companyMap.get(current.companyId);
  const mobileOpen = revealedMobiles.has(current.id);

  useEffect(() => {
    if (!inCall) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [inCall]);

  const finishCall = (outcome: CallLog['outcome']) => {
    logCall(current.id, outcome, seconds, note);
    setInCall(false);
    setSeconds(0);
    setNote('');
    setQueueIdx((i) => (i + 1) % people.length);
  };

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Cloud Dialer</h1>
          <span className="count-pill tabular">Queue {queueIdx + 1} / {people.length}</span>
        </div>
      </div>

      <div className="dialer-grid">
        <div className="dialer-console">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.7rem', opacity: 0.7 }}>
              {inCall ? 'LIVE CALL • RECORDING ON' : 'READY TO DIAL'}
            </span>
            <span className="tag" style={{ background: '#2a3723', color: '#dce6cf', borderColor: '#4f6d24' }}>
              LOCAL PRESENCE
            </span>
          </div>

          <div>
            <h2 style={{ color: '#fcfbf7', fontSize: '1.45rem' }}>{current.name}</h2>
            <p className="mono" style={{ margin: '4px 0 0', fontSize: '0.78rem', opacity: 0.75 }}>
              {current.title} &bull; {comp?.name}
            </p>
            <p className="mono" style={{ margin: '8px 0 0', fontSize: '0.88rem', color: '#b7d48c' }}>
              {mobileOpen ? current.mobile : 'Number locked — reveal below or dial demo'}
            </p>
          </div>

          <div className="dialer-timer tabular">{fmtTimer(seconds)}</div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {!inCall ? (
              <button type="button" className="btn btn-olive" onClick={() => setInCall(true)}>
                <Phone size={14} /> Start call
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-outline" onClick={() => setMuted((m) => !m)}>
                  {muted ? <MicOff size={14} /> : <Mic size={14} />} {muted ? 'Unmute' : 'Mute'}
                </button>
                <button type="button" className="btn btn-danger" onClick={() => finishCall('Connected')}>
                  <PhoneOff size={14} /> Hang up
                </button>
              </>
            )}
            {!mobileOpen && (
              <button type="button" className="btn btn-outline" onClick={() => revealMobile(current.id)}>
                Reveal mobile (8 cr)
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            <input
              className="input-sharp"
              style={{ background: '#24301d', borderColor: '#3f4f35', color: '#fcfbf7' }}
              placeholder="Call notes..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['Connected', 'Meeting Booked', 'Voicemail', 'No Answer'] as CallLog['outcome'][]).map((out) => (
                <button key={out} type="button" className="btn btn-outline btn-sm" onClick={() => finishCall(out)}>
                  Log: {out}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="stack-gap">
          <div className="panel-card">
            <div className="panel-head"><span>CALL SCRIPT</span><span>SIGNAL HOOK</span></div>
            <div className="panel-body" style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>
              “Hi {current.name.split(' ')[0]}, quick one—saw <strong>{current.lastSignal.toLowerCase()}</strong> at{' '}
              <strong>{comp?.name}</strong>. Teams using Meridian cut bounce rates below 1% with waterfall verification. Worth 90 seconds?”
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-head"><span>RECENT CALL LOGS</span><span className="tabular">{calls.length} calls</span></div>
            <div className="panel-body">
              {calls.map((c) => {
                const p = people.find((x) => x.id === c.personId);
                return (
                  <div key={c.id} className="kv-row">
                    <div>
                      <strong>{p?.name || 'Contact'}</strong>
                      <span className="cell-sub">{c.note}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={`tag ${c.outcome === 'Meeting Booked' ? 'tag-high' : 'tag-med'}`}>{c.outcome}</span>
                      <span className="cell-sub mono tabular">{c.durationSec}s &bull; {c.at}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
