import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const PLANS = [
  { name: 'Free', monthly: 0, annual: 0, credits: '100 credits/mo', popular: false, features: ['People & Company Search', 'Basic Filters', '2 Active Sequences', 'Chrome Extension'] },
  { name: 'Basic', monthly: 59, annual: 49, credits: '2,500 credits/mo', popular: false, features: ['Unlimited Sequences', 'Waterfall Enrichment', 'CRM Sync (HubSpot/SFDC)', 'Intent Signals'] },
  { name: 'Professional', monthly: 99, annual: 79, credits: '4,000 credits/mo', popular: true, features: ['Cloud Dialer & Recordings', 'AI Assistant + Research', 'Automated Workflows', 'Deliverability Suite'] },
  { name: 'Organization', monthly: 149, annual: 119, credits: 'Custom pool', popular: false, features: ['SSO / SAML & RBAC', 'Dedicated API Throughput', 'Website Visitor Deanon', 'Custom Onboarding'] },
];

export function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--c-bg)' }}>
      <header className="pub-nav">
        <div className="pub-nav-inner">
          <Link to="/" style={{ fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none', color: 'var(--c-ink)' }}>Meridian</Link>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/login" className="btn btn-outline btn-sm">Log in</Link>
            <Link to="/signup" className="btn btn-olive btn-sm">Start free</Link>
          </div>
        </div>
      </header>

      <div className="pub-container" style={{ padding: '64px 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 36px' }}>
          <span className="tag tag-high">PRICING</span>
          <h1 className="pub-h1" style={{ fontSize: '2.6rem' }}>The all-in-one platform to grow your business.</h1>
          <div style={{ display: 'inline-flex', border: '1px solid var(--c-ink)', background: 'var(--c-surface)' }}>
            <button type="button" className={`btn btn-sm ${!annual ? 'btn-olive' : ''}`} onClick={() => setAnnual(false)}>Monthly</button>
            <button type="button" className={`btn btn-sm ${annual ? 'btn-olive' : ''}`} onClick={() => setAnnual(true)}>Annual (Save 20%)</button>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((p) => (
            <article key={p.name} className={`price-card ${p.popular ? 'is-popular' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.05rem' }}>{p.name}</strong>
                {p.popular && <span className="tag tag-high">POPULAR</span>}
              </div>
              <div>
                <span className="price-num tabular">${annual ? p.annual : p.monthly}</span>
                <span className="muted" style={{ fontSize: '0.8rem' }}> /user/mo</span>
              </div>
              <span className="mono olive-text" style={{ fontSize: '0.72rem' }}>{p.credits}</span>
              <Link to="/signup" className={`btn btn-sm ${p.popular ? 'btn-olive' : 'btn-outline'}`}>
                Get started
              </Link>
              <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'grid', gap: 7, fontSize: '0.82rem' }}>
                {p.features.map((f) => (
                  <li key={f} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <Check size={13} className="olive-text" /> {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
