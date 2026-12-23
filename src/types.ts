export type Seniority = 'C-Suite' | 'VP' | 'Head' | 'Director' | 'Manager';
export type EmailStatus = 'Verified' | 'Catch-all' | 'Unverified';
export type IntentLevel = 'High' | 'Medium' | 'Low';
export type SequenceStatus = 'Active' | 'Paused';

export interface Company {
  id: string;
  name: string;
  domain: string;
  industry: string;
  employees: number;
  revenue: string;
  funding: string;
  location: string;
  intent: IntentLevel;
  intentScore: number;
  stack: string[];
  signal: string;
}

export interface Person {
  id: string;
  name: string;
  title: string;
  seniority: Seniority;
  department: string;
  companyId: string;
  email: string;
  mobile: string;
  status: EmailStatus;
  location: string;
  intent: IntentLevel;
  lastSignal: string;
  linkedin: string;
}

export interface SavedList {
  id: string;
  name: string;
  description: string;
  contactIds: string[];
  createdAt: string;
}

export interface SequenceStep {
  id: string;
  order: number;
  channel: 'Email' | 'LinkedIn' | 'Call' | 'Wait';
  title: string;
  delay: string;
  detail: string;
  openRate?: string;
}

export interface Sequence {
  id: string;
  name: string;
  status: SequenceStatus;
  enrolled: number;
  replied: number;
  openRate: string;
  replyRate: string;
  bounceRate: string;
  steps: SequenceStep[];
}

export interface CreditEntry {
  id: string;
  delta: number;
  note: string;
  at: string;
}

export interface CallLog {
  id: string;
  personId: string;
  outcome: 'Connected' | 'Voicemail' | 'No Answer' | 'Meeting Booked';
  durationSec: number;
  note: string;
  at: string;
}

export interface ActivityItem {
  id: string;
  tag: 'ENR' | 'SEQ' | 'TEL' | 'API' | 'LST' | 'SYS';
  text: string;
  at: string;
}
