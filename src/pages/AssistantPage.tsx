import { useState } from 'react';
import { Sparkles, Send, Plus, Search, Repeat2, BarChart3 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const PRESETS = [
  { label: 'Prospecting', icon: Search, prompt: 'Find high-intent VP RevOps leads in India and the US' },
  { label: 'Research', icon: Sparkles, prompt: 'Summarize buying signals for Kaveri Pay and Northstar Ops' },
  { label: 'Sequencing', icon: Repeat2, prompt: 'Draft a 3-step cold email sequence for Series B founders' },
  { label: 'Analytics', icon: BarChart3, prompt: 'Why is my reply rate higher for C-Suite than Managers?' },
];

export function AssistantPage() {
  const { user, people, companies } = useStore();
  const [input, setInput] = useState('');
  const [chatsLeft, setChatsLeft] = useState(5);
  const [messages, setMessages] = useState<Msg[]>([]);

  const sendPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const highPeople = people.filter((p) => p.intent === 'High').length;
    const highCos = companies.filter((c) => c.intent === 'High').map((c) => c.name).join(', ');
    let reply = `Based on your workspace (${people.length} contacts, ${companies.length} accounts): I found ${highPeople} high-intent buyers. Priority accounts right now are ${highCos}. Want me to enroll them into "Founders Q4 Outbound"?`;
    if (clean.toLowerCase().includes('sequence') || clean.toLowerCase().includes('email')) {
      reply = `Draft 3-step cadence:\n• Day 0 Email: Reference recent hiring/funding signal + 1-sentence value prop.\n• Day 2 LinkedIn: Short connection note referencing their post.\n• Day 4 Call: Local-presence dialer check-in with direct mobile.`;
    } else if (clean.toLowerCase().includes('reply')) {
      reply = `C-Suite leads convert at 16.2% vs 6.4% for Managers in your sample because signal-triggered emails tie directly to budget events (funding, team expansion, bounce cost).`;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u${Date.now()}`, role: 'user', text: clean },
      { id: `a${Date.now() + 1}`, role: 'assistant', text: reply },
    ]);
    setChatsLeft((c) => Math.max(0, c - 1));
    setInput('');
  };

  return (
    <div className="assistant-shell">
      <aside className="assistant-side">
        <strong>AI Assistant</strong>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setMessages([])}>
          <Plus size={13} /> Start new chat
        </button>
        <div className="rail-group-label" style={{ padding: '6px 0 0' }}>CONTEXT</div>
        <span className="muted" style={{ fontSize: '0.8rem' }}>Channels &bull; Context center &bull; Memory</span>
        <div className="rail-group-label" style={{ padding: '8px 0 0' }}>CHATS</div>
        <span className="muted" style={{ fontSize: '0.78rem' }}>
          {messages.length ? `${Math.ceil(messages.length / 2)} active message(s)` : 'No chats yet'}
        </span>
      </aside>

      <div className="assistant-main">
        {messages.length === 0 ? (
          <>
            <Sparkles size={26} className="olive-text" style={{ marginBottom: 10 }} />
            <h1 style={{ fontSize: '1.65rem', marginBottom: 20, textAlign: 'center' }}>
              I&apos;m your AI Assistant, ready when you are, {user?.name.split(' ')[0] || 'Subhash'}
            </h1>
          </>
        ) : (
          <div className="stack-gap" style={{ width: '100%', marginBottom: 18 }}>
            {messages.map((m) => (
              <div
                key={m.id}
                className="panel-card"
                style={{
                  background: m.role === 'user' ? 'var(--c-surface)' : 'var(--c-olive-tint)',
                  borderColor: m.role === 'user' ? 'var(--c-border-strong)' : 'var(--c-olive)',
                }}
              >
                <div className="panel-head"><span>{m.role === 'user' ? 'YOU' : 'MERIDIAN AI'}</span></div>
                <div className="panel-body" style={{ whiteSpace: 'pre-line', fontSize: '0.88rem' }}>{m.text}</div>
              </div>
            ))}
          </div>
        )}

        <form
          className="assistant-box"
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
        >
          <input
            className="input-sharp"
            style={{ border: 0, padding: '6px 2px', fontSize: '0.94rem' }}
            placeholder="What can I help you do?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="tag tag-med tabular">{chatsLeft} CHATS LEFT</span>
            <button type="submit" className="btn btn-olive btn-sm">
              <Send size={13} /> Ask AI
            </button>
          </div>
        </form>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14, justifyContent: 'center' }}>
          {PRESETS.map((p) => (
            <button key={p.label} type="button" className="btn btn-outline btn-sm" onClick={() => sendPrompt(p.prompt)}>
              <p.icon size={13} /> {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
