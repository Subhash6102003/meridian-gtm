import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import {
  SEED_ACTIVITY,
  SEED_CALLS,
  SEED_COMPANIES,
  SEED_CREDITS,
  SEED_LISTS,
  SEED_PEOPLE,
  SEED_SEQUENCES,
} from '../data/seed';
import type { ActivityItem, CallLog, Company, CreditEntry, Person, SavedList, Sequence } from '../types';

export interface AuthUser {
  name: string;
  email: string;
  company: string;
  role: string;
}

export interface OnboardingTask {
  id: string;
  group: 'prospect' | 'inbox' | 'outreach' | 'meetings';
  title: string;
  reward: number;
  done: boolean;
  cta: string;
  to: string;
}

export interface WorkTask {
  id: string;
  title: string;
  type: 'Call' | 'LinkedIn' | 'Email';
  due: string;
  person: string;
  done: boolean;
}

export interface DealCard {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: 'Discovery' | 'Demo' | 'Proposal' | 'Closed Won';
  owner: string;
}

export interface WorkflowPlay {
  id: string;
  name: string;
  trigger: string;
  action: string;
  runs: number;
  enabled: boolean;
}

interface ToastMsg {
  id: number;
  text: string;
}

interface StoreValue {
  user: AuthUser | null;
  login: (email: string, name?: string, company?: string) => void;
  logout: () => void;
  companies: Company[];
  people: Person[];
  companyMap: Map<string, Company>;
  query: string;
  setQuery: (q: string) => void;
  credits: number;
  creditLedger: CreditEntry[];
  revealedEmails: Set<string>;
  revealedMobiles: Set<string>;
  lists: SavedList[];
  sequences: Sequence[];
  calls: CallLog[];
  activity: ActivityItem[];
  onboarding: OnboardingTask[];
  onboardingPct: number;
  toggleOnboarding: (id: string) => void;
  tasks: WorkTask[];
  toggleTask: (id: string) => void;
  deals: DealCard[];
  advanceDeal: (id: string) => void;
  workflows: WorkflowPlay[];
  toggleWorkflow: (id: string) => void;
  activePerson: Person | null;
  setActivePerson: (p: Person | null) => void;
  toasts: ToastMsg[];
  toast: (text: string) => void;
  revealEmail: (personId: string) => boolean;
  revealMobile: (personId: string) => boolean;
  topUpCredits: (amount: number, note: string) => void;
  chargeCredits: (amount: number, note: string) => boolean;
  createList: (name: string, description: string) => void;
  deleteList: (listId: string) => void;
  addToList: (listId: string, personIds: string[]) => void;
  removeFromList: (listId: string, personId: string) => void;
  toggleSequence: (seqId: string) => void;
  enrollInSequence: (seqId: string, personIds: string[]) => void;
  createSequence: (name: string) => void;
  logCall: (personId: string, outcome: CallLog['outcome'], durationSec: number, note: string) => void;
  logActivity: (tag: ActivityItem['tag'], text: string) => void;
  exportCSV: (rows: Person[], filename: string) => void;
}

const INITIAL_ONBOARDING: OnboardingTask[] = [
  { id: 'ob1', group: 'prospect', title: 'Save a contact to start building your pipeline', reward: 5, done: false, cta: 'Save a prospect', to: '/app/people' },
  { id: 'ob2', group: 'prospect', title: 'Reveal a mobile number to reach buyers by phone', reward: 5, done: false, cta: 'Find numbers', to: '/app/people' },
  { id: 'ob3', group: 'prospect', title: 'Create a list to keep target prospects organized', reward: 5, done: false, cta: 'Create a list', to: '/app/lists' },
  { id: 'ob4', group: 'prospect', title: 'Save target companies with buying intent', reward: 5, done: false, cta: 'Save a company', to: '/app/companies' },
  { id: 'ob5', group: 'prospect', title: 'Install Chrome extension to prospect everywhere', reward: 5, done: true, cta: 'Installed', to: '/app/onboarding' },
  { id: 'ob6', group: 'inbox', title: 'Verify SPF, DKIM & DMARC on sending domain', reward: 5, done: false, cta: 'Check health', to: '/app/email-health' },
  { id: 'ob7', group: 'outreach', title: 'Launch your first multichannel sequence', reward: 10, done: false, cta: 'Open sequences', to: '/app/sequences' },
  { id: 'ob8', group: 'meetings', title: 'Publish your booking link for instant demos', reward: 5, done: false, cta: 'Set up link', to: '/app/meetings' },
];

const INITIAL_TASKS: WorkTask[] = [
  { id: 't1', title: 'Call Ananya Rao after pricing page visit', type: 'Call', due: 'Today', person: 'Ananya Rao', done: false },
  { id: 't2', title: 'Send LinkedIn note to Lukas Weber', type: 'LinkedIn', due: 'Today', person: 'Lukas Weber', done: false },
  { id: 't3', title: 'Review drafted intro for Siddharth Verma', type: 'Email', due: 'Tomorrow', person: 'Siddharth Verma', done: false },
  { id: 't4', title: 'Confirm Thursday demo slot with Marcus Chen', type: 'Email', due: 'Done', person: 'Marcus Chen', done: true },
];

const INITIAL_DEALS: DealCard[] = [
  { id: 'd1', name: 'Kaveri Pay GTM Seat Rollout', company: 'Kaveri Pay', value: 18000, stage: 'Demo', owner: 'Subhash M.' },
  { id: 'd2', name: 'Northstar Waterfall API', company: 'Northstar Ops', value: 42000, stage: 'Proposal', owner: 'Subhash M.' },
  { id: 'd3', name: 'Vektor Grid EU Outbound', company: 'Vektor Grid', value: 14400, stage: 'Discovery', owner: 'Aarav K.' },
  { id: 'd4', name: 'Saffron Cloud Annual Plan', company: 'Saffron Cloud', value: 24000, stage: 'Closed Won', owner: 'Subhash M.' },
];

const INITIAL_WORKFLOWS: WorkflowPlay[] = [
  { id: 'w1', name: 'High-Intent Pricing Visit Alert', trigger: 'Website visitor score >= 85', action: 'Find VP RevOps + Enroll in Sequence', runs: 142, enabled: true },
  { id: 'w2', name: 'New Series A Funding Trigger', trigger: 'Company raises funding', action: 'Enrich CEO & push to Slack', runs: 64, enabled: true },
  { id: 'w3', name: 'Bounce Auto-Suppression', trigger: 'Hard bounce detected', action: 'Remove from sequence + Waterfall re-check', runs: 19, enabled: false },
];

const StoreContext = createContext<StoreValue | null>(null);

function maskEmail(email: string) {
  const [u, d] = email.split('@');
  return `${u[0]}•••@${d}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem('meridian_auth_user');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const [companies] = useState<Company[]>(SEED_COMPANIES);
  const [people] = useState<Person[]>(SEED_PEOPLE);
  const [query, setQuery] = useState('');
  const [credits, setCredits] = useState(1250);
  const [creditLedger, setCreditLedger] = useState<CreditEntry[]>(SEED_CREDITS);
  const [revealedEmails, setRevealedEmails] = useState<Set<string>>(() => new Set());
  const [revealedMobiles, setRevealedMobiles] = useState<Set<string>>(() => new Set());
  const [lists, setLists] = useState<SavedList[]>(SEED_LISTS);
  const [sequences, setSequences] = useState<Sequence[]>(SEED_SEQUENCES);
  const [calls, setCalls] = useState<CallLog[]>(SEED_CALLS);
  const [activity, setActivity] = useState<ActivityItem[]>(SEED_ACTIVITY);
  const [onboarding, setOnboarding] = useState<OnboardingTask[]>(INITIAL_ONBOARDING);
  const [tasks, setTasks] = useState<WorkTask[]>(INITIAL_TASKS);
  const [deals, setDeals] = useState<DealCard[]>(INITIAL_DEALS);
  const [workflows, setWorkflows] = useState<WorkflowPlay[]>(INITIAL_WORKFLOWS);
  const [activePerson, setActivePerson] = useState<Person | null>(null);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const companyMap = useMemo(() => new Map(companies.map((c) => [c.id, c])), [companies]);

  const onboardingPct = useMemo(() => {
    const done = onboarding.filter((t) => t.done).length;
    return Math.round((done / onboarding.length) * 100);
  }, [onboarding]);

  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2600);
  }, []);

  const login = useCallback((email: string, name?: string, company?: string) => {
    const next: AuthUser = {
      email: email.trim() || 'founder@meridian-gtm.io',
      name: name?.trim() || email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Subhash',
      company: company?.trim() || 'Meridian Workspace',
      role: 'Admin',
    };
    setUser(next);
    try { localStorage.setItem('meridian_auth_user', JSON.stringify(next)); } catch {}
    toast(`Welcome back, ${next.name}`);
  }, [toast]);

  const logout = useCallback(() => {
    setUser(null);
    setActivePerson(null);
    try { localStorage.removeItem('meridian_auth_user'); } catch {}
    toast('Signed out');
  }, [toast]);

  const logActivity = useCallback((tag: ActivityItem['tag'], text: string) => {
    const at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActivity((prev) => [{ id: `a${Date.now()}${Math.random()}`, tag, text, at }, ...prev].slice(0, 20));
  }, []);

  const chargeCredits = useCallback((amount: number, note: string) => {
    if (credits < amount) {
      toast(`Insufficient credits (need ${amount})`);
      return false;
    }
    setCredits((c) => c - amount);
    const at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCreditLedger((prev) => [{ id: `cr${Date.now()}${Math.random()}`, delta: -amount, note, at }, ...prev]);
    return true;
  }, [credits, toast]);

  const topUpCredits = useCallback((amount: number, note: string) => {
    setCredits((c) => c + amount);
    const at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCreditLedger((prev) => [{ id: `cr${Date.now()}`, delta: amount, note, at }, ...prev]);
    toast(`Added +${amount.toLocaleString()} credits`);
  }, [toast]);

  const toggleOnboarding = useCallback((id: string) => {
    setOnboarding((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextDone = !t.done;
        if (nextDone) topUpCredits(t.reward, `Onboarding reward: ${t.title}`);
        return { ...t, done: nextDone };
      })
    );
  }, [topUpCredits]);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const advanceDeal = useCallback((id: string) => {
    const order: DealCard['stage'][] = ['Discovery', 'Demo', 'Proposal', 'Closed Won'];
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const idx = order.indexOf(d.stage);
        const next = order[Math.min(idx + 1, order.length - 1)];
        return { ...d, stage: next };
      })
    );
    toast('Deal stage updated');
  }, [toast]);

  const toggleWorkflow = useCallback((id: string) => {
    setWorkflows((prev) => prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)));
    toast('Workflow updated');
  }, [toast]);

  const revealEmail = useCallback((personId: string) => {
    if (revealedEmails.has(personId)) return true;
    const p = people.find((x) => x.id === personId);
    if (!p || !chargeCredits(1, `Email reveal: ${p.name}`)) return false;
    setRevealedEmails((prev) => new Set(prev).add(personId));
    logActivity('ENR', `Revealed verified email for ${p.name}.`);
    toast(`Unlocked ${p.email} (-1 credit)`);
    return true;
  }, [chargeCredits, logActivity, people, revealedEmails, toast]);

  const revealMobile = useCallback((personId: string) => {
    if (revealedMobiles.has(personId)) return true;
    const p = people.find((x) => x.id === personId);
    if (!p || !chargeCredits(8, `Mobile reveal: ${p.name}`)) return false;
    setRevealedMobiles((prev) => new Set(prev).add(personId));
    logActivity('TEL', `Revealed direct mobile for ${p.name}.`);
    toast(`Unlocked mobile for ${p.name} (-8 credits)`);
    return true;
  }, [chargeCredits, logActivity, people, revealedMobiles, toast]);

  const createList = useCallback((name: string, description: string) => {
    setLists((prev) => [{ id: `l${Date.now()}`, name, description: description || 'Custom segment', contactIds: [], createdAt: 'Just now' }, ...prev]);
    logActivity('LST', `Created list "${name}".`);
    toast(`Created list "${name}"`);
  }, [logActivity, toast]);

  const deleteList = useCallback((listId: string) => {
    setLists((prev) => prev.filter((l) => l.id !== listId));
    toast('List deleted');
  }, [toast]);

  const addToList = useCallback((listId: string, personIds: string[]) => {
    setLists((prev) => prev.map((l) => (l.id === listId ? { ...l, contactIds: Array.from(new Set([...l.contactIds, ...personIds])) } : l)));
    toast(`Saved ${personIds.length} contact(s) to list`);
  }, [toast]);

  const removeFromList = useCallback((listId: string, personId: string) => {
    setLists((prev) => prev.map((l) => (l.id === listId ? { ...l, contactIds: l.contactIds.filter((id) => id !== personId) } : l)));
  }, []);

  const toggleSequence = useCallback((seqId: string) => {
    setSequences((prev) => prev.map((s) => (s.id === seqId ? { ...s, status: s.status === 'Active' ? 'Paused' : 'Active' } : s)));
    toast('Sequence status updated');
  }, [toast]);

  const enrollInSequence = useCallback((seqId: string, personIds: string[]) => {
    setSequences((prev) => prev.map((s) => (s.id === seqId ? { ...s, enrolled: s.enrolled + personIds.length } : s)));
    toast(`Enrolled ${personIds.length} in sequence`);
  }, [toast]);

  const createSequence = useCallback((name: string) => {
    setSequences((prev) => [{
      id: `s${Date.now()}`, name, status: 'Paused', enrolled: 0, replied: 0, openRate: '0.0%', replyRate: '0.0%', bounceRate: '0.0%',
      steps: [
        { id: `st-${Date.now()}-1`, order: 1, channel: 'Email', title: 'Personalized intro email', delay: 'Day 0', detail: 'Drafted with signal merge tags.' },
        { id: `st-${Date.now()}-2`, order: 2, channel: 'Wait', title: 'Wait 2 business days', delay: '+2 days', detail: 'Auto-pauses on reply.' },
        { id: `st-${Date.now()}-3`, order: 3, channel: 'Call', title: 'Follow-up dialer task', delay: 'Day 2', detail: 'Queued in Calls.' },
      ],
    }, ...prev]);
    toast(`Created "${name}"`);
  }, [toast]);

  const logCall = useCallback((personId: string, outcome: CallLog['outcome'], durationSec: number, note: string) => {
    const p = people.find((x) => x.id === personId);
    setCalls((prev) => [{ id: `cl${Date.now()}`, personId, outcome, durationSec, note: note || 'No notes.', at: 'Just now' }, ...prev]);
    logActivity('TEL', `${outcome} call with ${p?.name || 'contact'} (${durationSec}s).`);
    toast(`Logged call: ${outcome}`);
  }, [logActivity, people, toast]);

  const exportCSV = useCallback((rows: Person[], filename: string) => {
    const header = ['Name', 'Title', 'Company', 'Domain', 'Email', 'Mobile', 'Location', 'Intent'];
    const lines = [
      header.join(','),
      ...rows.map((p) => {
        const c = companyMap.get(p.companyId);
        return [p.name, p.title, c?.name || '', c?.domain || '', revealedEmails.has(p.id) ? p.email : maskEmail(p.email), revealedMobiles.has(p.id) ? p.mobile : 'LOCKED', p.location, p.intent]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',');
      }),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    toast(`Exported ${rows.length} rows to ${filename}`);
  }, [companyMap, revealedEmails, revealedMobiles, toast]);

  return (
    <StoreContext.Provider
      value={{
        user, login, logout, companies, people, companyMap, query, setQuery, credits, creditLedger,
        revealedEmails, revealedMobiles, lists, sequences, calls, activity, onboarding, onboardingPct,
        toggleOnboarding, tasks, toggleTask, deals, advanceDeal, workflows, toggleWorkflow,
        activePerson, setActivePerson, toasts, toast, revealEmail, revealMobile, topUpCredits,
        chargeCredits, createList, deleteList, addToList, removeFromList, toggleSequence,
        enrollInSequence, createSequence, logCall, logActivity, exportCSV,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export { maskEmail };
