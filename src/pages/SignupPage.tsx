import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function SignupPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name || 'Founder', company || 'New Workspace');
    navigate('/app/home');
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <Link to="/" style={{ color: '#fcfbf7', textDecoration: 'none', fontWeight: 700, fontSize: '1.2rem' }}>
          Meridian GTM
        </Link>
        <div>
          <span className="tag" style={{ background: '#2d3c23', color: '#cfe0b6', borderColor: '#4f6d24' }}>FREE TRIAL</span>
          <h1 style={{ fontSize: '2.3rem', margin: '14px 0 12px', color: '#fcfbf7', lineHeight: 1.1 }}>
            Start with 1,250 demo credits instantly.
          </h1>
          <p style={{ opacity: 0.72, maxWidth: 420, margin: 0 }}>
            Complete the Onboarding Hub checklist inside the app to earn bonus credits and verify your sending domain.
          </p>
        </div>
        <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.6 }}>No credit card required</span>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div>
            <h1>Create your workspace</h1>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.84rem' }}>Takes under 30 seconds.</p>
          </div>
          <label style={{ display: 'grid', gap: 5 }}>
            <span className="kpi-label">FULL NAME</span>
            <input className="input-sharp" placeholder="Subhash Maurya" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label style={{ display: 'grid', gap: 5 }}>
            <span className="kpi-label">COMPANY NAME</span>
            <input className="input-sharp" placeholder="Meridian Labs" value={company} onChange={(e) => setCompany(e.target.value)} required />
          </label>
          <label style={{ display: 'grid', gap: 5 }}>
            <span className="kpi-label">WORK EMAIL</span>
            <input className="input-sharp" type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <button type="submit" className="btn btn-olive">Create free workspace &rarr;</button>
          <p className="muted" style={{ margin: 0, fontSize: '0.8rem', textAlign: 'center' }}>
            Already have an account? <Link to="/login" className="olive-text">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
