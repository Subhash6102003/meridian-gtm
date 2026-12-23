import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function LoginPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('subhash@meridian-gtm.io');
  const [password, setPassword] = useState('••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, 'Subhash');
    navigate('/app/home');
  };

  const quickSSO = (provider: string) => {
    login('subhash@meridian-gtm.io', `Subhash (${provider})`);
    navigate('/app/home');
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" style={{ color: '#fcfbf7', textDecoration: 'none', fontWeight: 700, fontSize: '1.2rem' }}>
          Meridian GTM
        </Link>
        <div>
          <span className="tag" style={{ background: '#2d3c23', color: '#cfe0b6', borderColor: '#4f6d24' }}>SECURE WORKSPACE</span>
          <h1 style={{ fontSize: '2.3rem', margin: '14px 0 12px', color: '#fcfbf7', lineHeight: 1.1 }}>
            One calm workspace for prospecting, outreach &amp; deals.
          </h1>
          <p style={{ opacity: 0.72, maxWidth: 420, margin: 0 }}>
            Log in to access AI Assistant, People Search, Waterfall Enrichment, Sequences, Calls, Deals, and Website Visitors.
          </p>
        </div>
        <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.6 }}>SOC 2 Ready &bull; GDPR &amp; DPDP Compliant Architecture</span>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div>
            <h1>Log in to Meridian</h1>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>Use any email for the pitch demo workspace.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => quickSSO('Google')}>Google SSO</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => quickSSO('Microsoft')}>Microsoft SSO</button>
          </div>

          <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: 12, display: 'grid', gap: 10 }}>
            <label style={{ display: 'grid', gap: 5 }}>
              <span className="kpi-label">WORK EMAIL</span>
              <input className="input-sharp" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label style={{ display: 'grid', gap: 5 }}>
              <span className="kpi-label">PASSWORD</span>
              <input className="input-sharp" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </label>
          </div>

          <button type="submit" className="btn btn-olive">Log in to workspace &rarr;</button>
          <p className="muted" style={{ margin: 0, fontSize: '0.8rem', textAlign: 'center' }}>
            New here? <Link to="/signup" className="olive-text">Create a free account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
