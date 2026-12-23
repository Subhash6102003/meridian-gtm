import { useState } from 'react';
import { Eye, EyeOff, Copy } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function SettingsPage() {
  const { credits, creditLedger, topUpCredits, toast } = useStore();
  const [showKey, setShowKey] = useState(false);
  const apiKey = 'mrd_live_demo_9f4a21c8b7e34011a5d2';

  const copyKey = () => {
    navigator.clipboard?.writeText(apiKey).catch(() => {});
    toast('Copied API key');
  };

  return (
    <div className="page-pad">
      <div className="page-head">
        <div className="page-title-row">
          <h1>Credits, Billing &amp; API</h1>
          <span className="count-pill tabular">{credits.toLocaleString()} credits available</span>
        </div>
        <button type="button" className="btn btn-olive btn-sm" onClick={() => topUpCredits(500, 'Pitch demo wallet top-up')}>
          +500 demo credits
        </button>
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="panel-card">
          <div className="panel-head"><span>API KEY &amp; WATERFALL ENDPOINT</span><span>REST v1</span></div>
          <div className="panel-body stack-gap">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                className="input-sharp mono"
                style={{ flex: 1, fontSize: '0.76rem' }}
                readOnly
                value={showKey ? apiKey : 'mrd_live_demo_••••••••••••••••••••'}
              />
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowKey((s) => !s)}>
                {showKey ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={copyKey}>
                <Copy size={13} />
              </button>
            </div>
            <pre className="code-box">{`curl -X POST https://api.meridian-gtm.io/v1/people/match \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ananya Rao","domain":"kaveripay.io"}'`}</pre>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-head"><span>CREDIT RULES</span><span>ATOMIC DEBIT</span></div>
          <div className="panel-body">
            <div className="kv-row"><span>Verified email reveal</span><strong className="mono">1 credit</strong></div>
            <div className="kv-row"><span>Direct mobile number</span><strong className="mono">8 credits</strong></div>
            <div className="kv-row"><span>Waterfall enrich API</span><strong className="mono">1 credit</strong></div>
            <div className="kv-row"><span>Failed / bounced lookup</span><strong className="olive-text mono">0 credits</strong></div>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-head"><span>CREDIT LEDGER</span><span className="tabular">{creditLedger.length} entries</span></div>
        <div className="panel-body">
          <ul className="activity-list">
            {creditLedger.slice(0, 12).map((entry) => (
              <li key={entry.id}>
                <span className={entry.delta > 0 ? 'olive-text' : 'clay-text'} style={{ fontWeight: 600 }}>
                  {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                </span>
                <span>{entry.note}</span>
                <span className="muted">{entry.at}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
