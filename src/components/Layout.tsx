import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home, Sparkles, Users, Building2, ListChecks, Database,
  Repeat2, Mail, PhoneCall, CheckSquare,
  Calendar, AudioLines, Briefcase,
  Workflow, BarChart3,
  Globe, FileInput, ShieldCheck, Settings, LogOut, Search, Download,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ContactDrawer } from './ContactDrawer';

export function Layout() {
  const { user, logout, query, setQuery, credits, onboardingPct, people, exportCSV, toasts } = useStore();
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const initials = (user?.name || 'SM').slice(0, 2).toUpperCase();

  return (
    <div className="app-shell">
      <aside className="nav-rail" aria-label="Workspace navigation">
        <NavLink to="/app/home" className="rail-brand">
          <svg viewBox="0 0 28 28" width="20" height="20" aria-hidden="true">
            <rect x="2" y="3" width="24" height="4.5" fill="var(--c-ink)" />
            <polygon points="3,10 19,10 25,14 19,18 3,18" fill="var(--c-olive)" />
            <rect x="2" y="20.5" width="24" height="4.5" fill="var(--c-ink)" />
          </svg>
          <span>Meridian</span>
          <span className="rail-brand-tag">APP</span>
        </NavLink>

        <nav className="rail-menu">
          <NavLink to="/app/home" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Home size={14} /> Home</NavLink>
          <NavLink to="/app/assistant" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Sparkles size={14} /> AI Assistant</NavLink>
        </nav>

        <div className="rail-group-label">PROSPECT AND ENRICH</div>
        <nav className="rail-menu">
          <NavLink to="/app/people" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Users size={14} /> People</NavLink>
          <NavLink to="/app/companies" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Building2 size={14} /> Companies</NavLink>
          <NavLink to="/app/lists" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><ListChecks size={14} /> Lists</NavLink>
          <NavLink to="/app/data-enrichment" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Database size={14} /> Data enrichment</NavLink>
        </nav>

        <div className="rail-group-label">ENGAGE</div>
        <nav className="rail-menu">
          <NavLink to="/app/sequences" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Repeat2 size={14} /> Sequences</NavLink>
          <NavLink to="/app/emails" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Mail size={14} /> Emails</NavLink>
          <NavLink to="/app/calls" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><PhoneCall size={14} /> Calls</NavLink>
          <NavLink to="/app/tasks" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><CheckSquare size={14} /> Tasks</NavLink>
        </nav>

        <div className="rail-group-label">WIN DEALS</div>
        <nav className="rail-menu">
          <NavLink to="/app/meetings" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Calendar size={14} /> Meetings</NavLink>
          <NavLink to="/app/conversations" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><AudioLines size={14} /> Conversations</NavLink>
          <NavLink to="/app/deals" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Briefcase size={14} /> Deals</NavLink>
        </nav>

        <div className="rail-group-label">TOOLS AND AUTOMATION</div>
        <nav className="rail-menu">
          <NavLink to="/app/workflows" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Workflow size={14} /> Workflows</NavLink>
          <NavLink to="/app/analytics" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><BarChart3 size={14} /> Analytics</NavLink>
        </nav>

        <div className="rail-group-label">INBOUND</div>
        <nav className="rail-menu">
          <NavLink to="/app/website-visitors" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Globe size={14} /> Website visitors</NavLink>
          <NavLink to="/app/forms" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><FileInput size={14} /> Forms</NavLink>
        </nav>

        <div className="rail-footer">
          <NavLink to="/app/upgrade" className="rail-upgrade-btn">Upgrade</NavLink>
          <NavLink to="/app/onboarding" className="rail-onboard-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600, marginBottom: 5 }}>
              <span>Onboarding hub</span>
              <span className="mono tabular olive-text">{onboardingPct}%</span>
            </div>
            <div className="bar-track" style={{ height: 6 }}>
              <div className="bar-fill" style={{ width: `${onboardingPct}%` }} />
            </div>
          </NavLink>
          <NavLink to="/app/email-health" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><ShieldCheck size={14} /> Email setup &amp; health</NavLink>
          <NavLink to="/app/settings" className={({ isActive }) => `rail-item ${isActive ? 'is-active' : ''}`}><Settings size={14} /> Admin Settings</NavLink>
          <button type="button" className="rail-item" onClick={() => { logout(); navigate('/'); }}>
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="global-search">
            <Search size={14} className="muted" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (!window.location.pathname.includes('/people')) navigate('/app/people');
              }}
              placeholder="Search or ask a question in Meridian..."
              aria-label="Global search"
            />
            <kbd>Ctrl+K</kbd>
          </div>

          <div className="topbar-right">
            <NavLink to="/app/settings" className="credit-pill tabular">
              <span className="dot-olive" />
              <strong>{credits.toLocaleString()}</strong>
              <span>credits</span>
            </NavLink>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => exportCSV(people, 'meridian-leads.csv')}>
              <Download size={13} /> Export
            </button>
            <div className="avatar-box" title={user?.email || 'Workspace'}>{initials}</div>
          </div>
        </header>

        <main>
          <Outlet />
        </main>
      </div>

      <ContactDrawer />

      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.text}</div>
        ))}
      </div>
    </div>
  );
}
