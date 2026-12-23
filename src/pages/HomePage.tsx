import { Link } from 'react-router-dom';
import { CheckSquare, Square, Shield, PlayCircle, BookOpen } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function HomePage() {
  const { onboarding, onboardingPct, toggleOnboarding } = useStore();
  const earned = onboarding.filter((t) => t.done).reduce((a, t) => a + t.reward, 0);

  return (
    <div className="page-pad" style={{ maxWidth: 980 }}>
      <div className="page-head">
        <div>
          <h1>Get started with Meridian</h1>
          <p className="muted" style={{ margin: '4px 0 0', fontSize: '0.86rem' }}>
            Complete these tasks to earn bonus credits and launch your outbound engine.
          </p>
        </div>
        <span className="tag tag-high tabular">{onboardingPct}% Completed</span>
      </div>

      <div className="panel-card" style={{ marginBottom: 16 }}>
        <div className="panel-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: 8 }}>
            <span className="mono olive-text">You&apos;ve earned {earned} credits</span>
            <span className="mono muted tabular">{onboarding.filter((t) => t.done).length} / {onboarding.length} completed</span>
          </div>
          <div className="bar-track" style={{ height: 8 }}>
            <div className="bar-fill" style={{ width: `${onboardingPct}%` }} />
          </div>
        </div>
      </div>

      <div className="panel-card" style={{ marginBottom: 22 }}>
        <div className="panel-head">
          <span>ONBOARDING CHECKLIST</span>
          <span>CLICK TO COMPLETE &amp; EARN CREDITS</span>
        </div>
        <div className="panel-body">
          {onboarding.map((task) => (
            <div key={task.id} className="kv-row">
              <button
                type="button"
                onClick={() => toggleOnboarding(task.id)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', border: 0, cursor: 'pointer', color: 'var(--c-ink)', fontSize: '0.86rem', textAlign: 'left', padding: 0 }}
              >
                {task.done ? <CheckSquare size={16} className="olive-text" /> : <Square size={16} className="muted" />}
                <span style={{ textDecoration: task.done ? 'line-through' : 'none', opacity: task.done ? 0.6 : 1 }}>
                  {task.title}
                </span>
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="tag tag-med mono">+{task.reward} cr</span>
                <Link to={task.to} className={`btn btn-sm ${task.done ? 'btn-outline' : 'btn-olive'}`}>
                  {task.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 style={{ marginBottom: 12 }}>More resources to help you master Meridian</h2>
      <div className="grid-3">
        {[
          { icon: Shield, title: 'Learn with Meridian Academy', desc: 'Short walkthroughs on deliverability, waterfall enrichment, and outbound copy.' },
          { icon: PlayCircle, title: 'Watch a live webinar', desc: 'See AI Assistant, Sequences, and Dialer workflows run end-to-end.' },
          { icon: BookOpen, title: 'Go deeper with docs', desc: 'API reference, webhook events, and CRM field mapping guides.' },
        ].map((r) => (
          <div key={r.title} className="panel-card">
            <div className="panel-body stack-gap">
              <r.icon size={20} className="olive-text" />
              <h3>{r.title}</h3>
              <p className="muted" style={{ margin: 0, fontSize: '0.82rem' }}>{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
