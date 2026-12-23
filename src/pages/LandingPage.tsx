import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail, Phone, Sparkles, ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function LandingPage() {
  const { user } = useStore();
  const [menu, setMenu] = useState<string | null>(null);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--c-bg)' }}>
      {/* Public Marketing Navbar with Mega Dropdowns */}
      <header className="pub-nav" onMouseLeave={() => setMenu(null)}>
        <div className="pub-nav-inner">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--c-ink)', fontWeight: 700, fontSize: '1.12rem' }}>
            <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
              <rect x="2" y="3" width="24" height="4.5" fill="var(--c-ink)" />
              <polygon points="3,10 19,10 25,14 19,18 3,18" fill="var(--c-olive)" />
              <rect x="2" y="20.5" width="24" height="4.5" fill="var(--c-ink)" />
            </svg>
            Meridian
          </Link>

          <nav className="pub-links" aria-label="Public navigation">
            <div className="pub-mega-wrap">
              <button type="button" className="pub-link" onMouseEnter={() => setMenu('products')} onClick={() => setMenu(menu === 'products' ? null : 'products')}>
                Products <ChevronDown size={13} />
              </button>
              {menu === 'products' && (
                <div className="pub-mega">
                  <div>
                    <h4>GTM Layers</h4>
                    <Link to="/signup">Data<span>Unify B2B intelligence into one graph</span></Link>
                    <Link to="/signup">Intelligence<span>Run AI agents in the background</span></Link>
                    <Link to="/signup">Execution<span>Sequences, dialer, emails &amp; tasks</span></Link>
                  </div>
                  <div>
                    <h4>Products</h4>
                    <Link to="/signup">Meridian Data<span>240M+ contacts &amp; 30M+ companies</span></Link>
                    <Link to="/signup">AI Assistant<span>Research &amp; draft campaigns in seconds</span></Link>
                    <Link to="/signup">Waterfall Enrich<span>Zero-waste multi-provider verification</span></Link>
                  </div>
                  <div>
                    <h4>Capabilities</h4>
                    <Link to="/signup">Deliverability Suite<span>SPF/DKIM/DMARC &amp; warmup health</span></Link>
                    <Link to="/signup">Website Visitors<span>Deanonymize high-intent traffic</span></Link>
                    <Link to="/signup">API &amp; Workflows<span>Automate every CRM trigger</span></Link>
                  </div>
                </div>
              )}
            </div>

            <div className="pub-mega-wrap">
              <button type="button" className="pub-link" onMouseEnter={() => setMenu('solutions')} onClick={() => setMenu(menu === 'solutions' ? null : 'solutions')}>
                Solutions <ChevronDown size={13} />
              </button>
              {menu === 'solutions' && (
                <div className="pub-mega">
                  <div>
                    <h4>By Role</h4>
                    <Link to="/signup">RevOps<span>Clean pipelines &amp; routing</span></Link>
                    <Link to="/signup">Sales Leaders<span>Forecast &amp; coach every call</span></Link>
                    <Link to="/signup">Founders<span>Outbound without bloat</span></Link>
                  </div>
                  <div>
                    <h4>By Team Size</h4>
                    <Link to="/signup">Startups<span>Launch outbound in 10 minutes</span></Link>
                    <Link to="/signup">Mid-Market<span>Multi-seat shared credits</span></Link>
                  </div>
                  <div>
                    <h4>By Use Case</h4>
                    <Link to="/signup">Outbound<span>Sequences &amp; dialer queue</span></Link>
                    <Link to="/signup">Inbound<span>Forms + visitor deanonymization</span></Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/pricing" className="pub-link">Pricing</Link>
            <a href="#faq" className="pub-link">FAQ</a>
          </nav>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {user ? (
              <Link to="/app/home" className="btn btn-olive btn-sm">Open Workspace &rarr;</Link>
            ) : (
              <>
                <Link to="/login" className="pub-link" style={{ padding: '0 8px' }}>Log in</Link>
                <Link to="/signup" className="btn btn-outline btn-sm">Sign up for free</Link>
                <Link to="/signup" className="btn btn-olive btn-sm">Get a demo</Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pub-hero">
        <div className="pub-container pub-hero-grid">
          <div>
            <span className="tag tag-high">AI GTM REVENUE PLATFORM</span>
            <h1 className="pub-h1">
              Find buyers.<br />
              <span className="olive-text">Win every deal.</span>
            </h1>
            <p className="pub-lead">
              The all-in-one B2B intelligence, waterfall enrichment, multichannel engagement,
              and inbound intent platform—built on one crisp, high-speed workspace.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/signup" className="btn btn-olive" style={{ padding: '12px 22px' }}>
                Start free workspace <ArrowRight size={15} />
              </Link>
              <Link to="/login" className="btn btn-outline" style={{ padding: '12px 22px' }}>
                Log in to demo app
              </Link>
            </div>
            <p className="muted mono" style={{ fontSize: '0.72rem', marginTop: 14 }}>
              Free credits included &bull; No credit card required &bull; Instant workspace tour
            </p>
          </div>

          <div className="pub-preview-card">
            <div className="panel-head">
              <span>LIVE OUTBOUND PREVIEW</span>
              <span className="tag tag-high">AI READY</span>
            </div>
            <div className="panel-body stack-gap">
              <div className="wf-step is-done">
                <Mail size={15} className="olive-text" />
                <div>
                  <strong>Email sequence generated</strong>
                  <span className="cell-sub">Signal: Hiring 4 RevOps engineers</span>
                </div>
                <span className="mono olive-text" style={{ marginLeft: 'auto', fontSize: '0.72rem' }}>48% open</span>
              </div>
              <div className="wf-step">
                <Phone size={15} />
                <div>
                  <strong>Cloud dialer call queued</strong>
                  <span className="cell-sub">Direct mobile verified via waterfall</span>
                </div>
                <span className="mono muted" style={{ marginLeft: 'auto', fontSize: '0.72rem' }}>Day 2</span>
              </div>
              <div className="wf-step">
                <Sparkles size={15} className="olive-text" />
                <div>
                  <strong>AI Assistant research brief</strong>
                  <span className="cell-sub">Kaveri Pay &bull; Series B ($24M)</span>
                </div>
                <span className="mono muted" style={{ marginLeft: 'auto', fontSize: '0.72rem' }}>94/100</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 GTM Pillars */}
      <section className="pub-section">
        <div className="pub-container">
          <div style={{ maxWidth: 640, marginBottom: 32 }}>
            <span className="mono olive-text" style={{ fontSize: '0.7rem', fontWeight: 600 }}>UNIFIED GTM STACK</span>
            <h2 style={{ fontSize: '2.1rem', marginTop: 8 }}>One system from first signal to closed-won.</h2>
          </div>
          <div className="grid-3">
            {[
              { tag: '01 / PROSPECT', title: 'People, Companies & Waterfall Enrich', desc: 'Faceted search across contacts and accounts with atomic credit reveals, lists, and Data Health Center.' },
              { tag: '02 / ENGAGE', title: 'Sequences, Emails, Calls & Tasks', desc: 'Coordinate automated emails, dialer queues, LinkedIn tasks, and deliverability health from one rail.' },
              { tag: '03 / WIN & INBOUND', title: 'Deals, Conversations & Visitors', desc: 'Track Kanban pipeline, call recordings, booking links, inbound forms, and deanonymized website visitors.' },
            ].map((item) => (
              <article key={item.tag} className="panel-card">
                <div className="panel-head"><span>{item.tag}</span></div>
                <div className="panel-body">
                  <h3>{item.title}</h3>
                  <p className="muted" style={{ fontSize: '0.86rem', margin: '8px 0 0' }}>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Explainer */}
      <section className="pub-section" style={{ background: 'var(--c-surface-2)' }}>
        <div className="pub-container grid-2">
          <div>
            <span className="mono olive-text" style={{ fontSize: '0.7rem', fontWeight: 600 }}>TRANSPARENT ECONOMY</span>
            <h2 style={{ fontSize: '2rem', margin: '8px 0 12px' }}>How Meridian credits work</h2>
            <p className="muted" style={{ margin: '0 0 20px' }}>
              Every seat shares one atomic pool. Pay only when records verify—never for dead bounces.
            </p>
            <Link to="/pricing" className="btn btn-olive">Compare all plans &rarr;</Link>
          </div>
          <div className="panel-card">
            <div className="panel-body">
              {[
                ['Verified email reveal', '1 credit'],
                ['Direct mobile number', '8 credits'],
                ['Waterfall API enrichment', '1 credit'],
                ['Unverified / bounced lookup', '0 credits'],
              ].map(([label, cost]) => (
                <div key={label} className="kv-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Check size={14} className="olive-text" /> {label}
                  </span>
                  <strong className="mono tabular">{cost}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="pub-section">
        <div className="pub-container" style={{ maxWidth: 820 }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 20 }}>Frequently asked questions</h2>
          <div className="stack-gap">
            {[
              ['Do I need a login to see the workspace?', 'Yes—just like app.apollo.io, the marketing landing page and pricing sit publicly at / and /pricing, while all 21 workspace routes live safely behind /login and /signup.'],
              ['Is the authentication flow real?', 'Yes, it uses a protected route guard backed by persisted session state (localStorage). Log in with any email or one-click demo SSO to unlock /app/home and every module.'],
              ['What can we swap in for production?', 'Replace the seeded React store with Postgres + Meilisearch/Elasticsearch + Redis queues + Gmail/Outlook OAuth and Stripe billing when moving beyond pitch demo.'],
            ].map(([q, a]) => (
              <details key={q} className="panel-card" open={q.startsWith('Do I')}>
                <summary style={{ padding: '14px 18px', fontWeight: 600, cursor: 'pointer' }}>{q}</summary>
                <p className="muted" style={{ margin: 0, padding: '0 18px 16px', fontSize: '0.88rem' }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pub-footer">
        <div className="pub-container">
          <div className="pub-footer-grid">
            <div>
              <strong style={{ fontSize: '1.1rem' }}>Meridian</strong>
              <p className="muted" style={{ fontSize: '0.82rem', marginTop: 8 }}>
                Warm-olive B2B intelligence &amp; outbound operating system built for modern GTM teams.
              </p>
            </div>
            <div>
              <h4>PRODUCT</h4>
              <Link to="/signup">People Search</Link>
              <Link to="/signup">Companies</Link>
              <Link to="/signup">Sequences</Link>
              <Link to="/signup">Waterfall Enrich</Link>
            </div>
            <div>
              <h4>WIN DEALS</h4>
              <Link to="/signup">Meetings</Link>
              <Link to="/signup">Conversations</Link>
              <Link to="/signup">Deals Pipeline</Link>
              <Link to="/signup">Analytics</Link>
            </div>
            <div>
              <h4>INBOUND</h4>
              <Link to="/signup">Website Visitors</Link>
              <Link to="/signup">Forms</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
            <div>
              <h4>ACCOUNT</h4>
              <Link to="/login">Log in</Link>
              <Link to="/signup">Sign up free</Link>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--c-border)', paddingTop: 18, fontSize: '0.72rem' }} className="mono muted">
            &copy; 2026 Meridian GTM &bull; Pitch Demo Build
          </div>
        </div>
      </footer>
    </div>
  );
}
