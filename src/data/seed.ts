import type { Company, Person, SavedList, Sequence, CreditEntry, CallLog, ActivityItem } from '../types';

export const SEED_COMPANIES: Company[] = [
  { id: 'c1', name: 'Kaveri Pay', domain: 'kaveripay.io', industry: 'Fintech', employees: 185, revenue: '$18M ARR', funding: 'Series B ($24M)', location: 'India', intent: 'High', intentScore: 94, stack: ['Stripe', 'Postgres', 'Segment', 'HubSpot'], signal: 'Hiring 4 RevOps engineers' },
  { id: 'c2', name: 'Northstar Ops', domain: 'northstarops.com', industry: 'SaaS', employees: 420, revenue: '$46M ARR', funding: 'Series C ($62M)', location: 'United States', intent: 'High', intentScore: 91, stack: ['AWS', 'Snowflake', 'Salesforce', 'Okta'], signal: 'Evaluated GTM enrichment' },
  { id: 'c3', name: 'Vektor Grid', domain: 'vektorgrid.ai', industry: 'AI Infra', employees: 96, revenue: '$11M ARR', funding: 'Series A ($15M)', location: 'Germany', intent: 'High', intentScore: 89, stack: ['Kubernetes', 'Datadog', 'Linear', 'PostHog'], signal: 'Launched EU enterprise tier' },
  { id: 'c4', name: 'Helios Health', domain: 'helioshealth.co', industry: 'HealthTech', employees: 610, revenue: '$74M ARR', funding: 'Series D ($98M)', location: 'United Kingdom', intent: 'Medium', intentScore: 68, stack: ['GCP', 'BigQuery', 'Zendesk', 'Slack'], signal: 'New VP Sales appointed' },
  { id: 'c5', name: 'Arbor Freight', domain: 'arborfreight.com', industry: 'Logistics', employees: 310, revenue: '$32M ARR', funding: 'Series B ($29M)', location: 'United States', intent: 'Medium', intentScore: 63, stack: ['SAP', 'React', 'Snowflake', 'Twilio'], signal: 'Expanding Midwest lanes' },
  { id: 'c6', name: 'Saffron Cloud', domain: 'saffroncloud.in', industry: 'SaaS', employees: 142, revenue: '$14M ARR', funding: 'Series A ($11M)', location: 'India', intent: 'High', intentScore: 92, stack: ['Next.js', 'Supabase', 'PostHog', 'Apollo'], signal: 'Raised Series A 3 weeks ago' },
  { id: 'c7', name: 'Meridian Bio', domain: 'meridianbio.sg', industry: 'HealthTech', employees: 230, revenue: '$26M ARR', funding: 'Series B ($31M)', location: 'Singapore', intent: 'Low', intentScore: 34, stack: ['Azure', 'PowerBI', 'Jira', 'Notion'], signal: 'No recent intent spike' },
  { id: 'c8', name: 'Fieldwork AI', domain: 'fieldwork.dev', industry: 'AI Infra', employees: 64, revenue: '$6.2M ARR', funding: 'Seed ($5.5M)', location: 'United States', intent: 'High', intentScore: 96, stack: ['Vercel', 'ClickHouse', 'Stripe', 'Resend'], signal: 'Outbound SDR team doubled' },
];

export const SEED_PEOPLE: Person[] = [
  { id: 'p1', name: 'Ananya Rao', title: 'VP of Revenue Operations', seniority: 'VP', department: 'RevOps', companyId: 'c1', email: 'ananya.rao@kaveripay.io', mobile: '+91 98201 44120', status: 'Verified', location: 'India', intent: 'High', lastSignal: 'Visited pricing page 2h ago', linkedin: 'linkedin.com/in/ananyarao-demo' },
  { id: 'p2', name: 'Marcus Chen', title: 'Chief Revenue Officer', seniority: 'C-Suite', department: 'Sales', companyId: 'c2', email: 'm.chen@northstarops.com', mobile: '+1 (415) 555-0194', status: 'Verified', location: 'United States', intent: 'High', lastSignal: 'Hiring 3 Enterprise AEs', linkedin: 'linkedin.com/in/marcuschen-demo' },
  { id: 'p3', name: 'Lukas Weber', title: 'Head of Growth', seniority: 'Head', department: 'Marketing', companyId: 'c3', email: 'lukas@vektorgrid.ai', mobile: '+49 170 555 8821', status: 'Verified', location: 'Germany', intent: 'High', lastSignal: 'Compared outbound tools', linkedin: 'linkedin.com/in/lukasweber-demo' },
  { id: 'p4', name: 'Priya Nair', title: 'Director of Partnerships', seniority: 'Director', department: 'Partnerships', companyId: 'c1', email: 'priya@kaveripay.io', mobile: '+91 98450 22910', status: 'Catch-all', location: 'India', intent: 'Medium', lastSignal: 'Attended SaaS Summit', linkedin: 'linkedin.com/in/priyanair-demo' },
  { id: 'p5', name: 'Hannah Abbott', title: 'VP of Sales Enablement', seniority: 'VP', department: 'Sales', companyId: 'c4', email: 'h.abbott@helioshealth.co', mobile: '+44 7700 900412', status: 'Verified', location: 'United Kingdom', intent: 'Medium', lastSignal: 'Published Q4 GTM thread', linkedin: 'linkedin.com/in/hannahabbott-demo' },
  { id: 'p6', name: 'David Morales', title: 'Director of Demand Gen', seniority: 'Director', department: 'Marketing', companyId: 'c5', email: 'dmorales@arborfreight.com', mobile: '+1 (312) 555-0148', status: 'Verified', location: 'United States', intent: 'Medium', lastSignal: 'Added HubSpot pixel', linkedin: 'linkedin.com/in/davidmorales-demo' },
  { id: 'p7', name: 'Siddharth Verma', title: 'Co-Founder & CEO', seniority: 'C-Suite', department: 'Executive', companyId: 'c6', email: 'sid@saffroncloud.in', mobile: '+91 99100 33841', status: 'Verified', location: 'India', intent: 'High', lastSignal: 'Announced $11M Series A', linkedin: 'linkedin.com/in/sidverma-demo' },
  { id: 'p8', name: 'Mei Lin Tan', title: 'Head of Commercial Ops', seniority: 'Head', department: 'RevOps', companyId: 'c7', email: 'meilin@meridianbio.sg', mobile: '+65 9123 4567', status: 'Unverified', location: 'Singapore', intent: 'Low', lastSignal: 'Profile updated 18d ago', linkedin: 'linkedin.com/in/meilintan-demo' },
  { id: 'p9', name: 'Rachel Kim', title: 'VP of Marketing', seniority: 'VP', department: 'Marketing', companyId: 'c2', email: 'rachel.kim@northstarops.com', mobile: '+1 (415) 555-0177', status: 'Verified', location: 'United States', intent: 'High', lastSignal: 'Researching ABM platforms', linkedin: 'linkedin.com/in/rachelkim-demo' },
  { id: 'p10', name: 'Owen Brooks', title: 'Outbound Sales Manager', seniority: 'Manager', department: 'Sales', companyId: 'c8', email: 'owen@fieldwork.dev', mobile: '+1 (650) 555-0131', status: 'Verified', location: 'United States', intent: 'High', lastSignal: 'Searching cold dialer API', linkedin: 'linkedin.com/in/owenbrooks-demo' },
  { id: 'p11', name: 'Elena Fischer', title: 'Director of GTM Systems', seniority: 'Director', department: 'RevOps', companyId: 'c3', email: 'elena@vektorgrid.ai', mobile: '+49 160 555 4410', status: 'Catch-all', location: 'Germany', intent: 'Medium', lastSignal: 'Active on Clay community', linkedin: 'linkedin.com/in/elenafischer-demo' },
  { id: 'p12', name: 'Vikram Deshmukh', title: 'Head of Enterprise Sales', seniority: 'Head', department: 'Sales', companyId: 'c6', email: 'vikram@saffroncloud.in', mobile: '+91 98220 77312', status: 'Verified', location: 'India', intent: 'High', lastSignal: 'Hiring 2 BDRs in Bengaluru', linkedin: 'linkedin.com/in/vikramd-demo' },
  { id: 'p13', name: 'Claire Bennett', title: 'Revenue Ops Manager', seniority: 'Manager', department: 'RevOps', companyId: 'c4', email: 'claire.b@helioshealth.co', mobile: '+44 7700 900891', status: 'Verified', location: 'United Kingdom', intent: 'Low', lastSignal: 'No signal in 30d', linkedin: 'linkedin.com/in/claireb-demo' },
  { id: 'p14', name: 'Jason Patel', title: 'Chief Operating Officer', seniority: 'C-Suite', department: 'Executive', companyId: 'c8', email: 'jason@fieldwork.dev', mobile: '+1 (650) 555-0182', status: 'Verified', location: 'United States', intent: 'High', lastSignal: 'Speaking at DevTools Conf', linkedin: 'linkedin.com/in/jasonpatel-demo' },
];

export const SEED_LISTS: SavedList[] = [
  { id: 'l1', name: 'Q4 High-Intent RevOps', description: 'VPs & Directors showing pricing or enrichment intent', contactIds: ['p1', 'p2', 'p9', 'p12'], createdAt: 'Dec 18, 2026' },
  { id: 'l2', name: 'India SaaS Founders', description: 'Series A/B founders and commercial heads in India', contactIds: ['p7', 'p4', 'p12'], createdAt: 'Dec 14, 2026' },
];

export const SEED_SEQUENCES: Sequence[] = [
  {
    id: 's1',
    name: 'Founders Q4 Outbound',
    status: 'Active',
    enrolled: 42,
    replied: 5,
    openRate: '48.2%',
    replyRate: '11.4%',
    bounceRate: '0.8%',
    steps: [
      { id: 'st1', order: 1, channel: 'Email', title: 'Trigger intro — Recent funding / hiring', delay: 'Day 0', detail: 'Personalized first line referencing company signal + soft CTA.', openRate: '54%' },
      { id: 'st2', order: 2, channel: 'Wait', title: 'Smart wait (business days)', delay: '+2 days', detail: 'Skips weekends and auto-exits if prospect replies.' },
      { id: 'st3', order: 3, channel: 'LinkedIn', title: 'Connection request + short note', delay: 'Day 2', detail: 'Queued manual task inside extension & rep inbox.' },
      { id: 'st4', order: 4, channel: 'Call', title: 'Dialer follow-up task', delay: 'Day 4', detail: 'Opens directly in Cloud Dialer queue with call script.' },
    ],
  },
  {
    id: 's2',
    name: 'RevOps Tech-Stack Trigger',
    status: 'Active',
    enrolled: 27,
    replied: 4,
    openRate: '53.1%',
    replyRate: '14.8%',
    bounceRate: '0.4%',
    steps: [
      { id: 'st5', order: 1, channel: 'Email', title: 'Stack-specific enrichment pitch', delay: 'Day 0', detail: 'Mentions HubSpot / Salesforce bi-directional sync.', openRate: '59%' },
      { id: 'st6', order: 2, channel: 'Wait', title: 'Wait for open signal', delay: '+3 days', detail: 'Branches to call task if opened >= 2 times.' },
      { id: 'st7', order: 3, channel: 'Email', title: 'Case study & 10-min walkthrough', delay: 'Day 3', detail: 'Shares bounce reduction proof (-68% hard bounces).', openRate: '46%' },
    ],
  },
  {
    id: 's3',
    name: 'Series B Re-Engagement',
    status: 'Paused',
    enrolled: 19,
    replied: 1,
    openRate: '34.0%',
    replyRate: '6.2%',
    bounceRate: '1.2%',
    steps: [
      { id: 'st8', order: 1, channel: 'Email', title: 'New waterfall release note', delay: 'Day 0', detail: 'Re-engages closed-lost accounts with updated coverage.', openRate: '34%' },
      { id: 'st9', order: 2, channel: 'Call', title: 'Check-in call', delay: 'Day 5', detail: 'Quick qualification call for Q1 planning.' },
    ],
  },
];

export const SEED_CREDITS: CreditEntry[] = [
  { id: 'cr1', delta: 1250, note: 'Initial workspace allocation (Pitch Demo)', at: 'Today, 09:00' },
];

export const SEED_CALLS: CallLog[] = [
  { id: 'cl1', personId: 'p2', outcome: 'Meeting Booked', durationSec: 214, note: 'Booked 20-min demo for Thursday 10am PT.', at: 'Yesterday' },
  { id: 'cl2', personId: 'p7', outcome: 'Connected', durationSec: 128, note: 'Asked for waterfall enrichment comparison sheet.', at: 'Dec 20' },
];

export const SEED_ACTIVITY: ActivityItem[] = [
  { id: 'a1', tag: 'SYS', text: 'Seeded 14 decision-makers across 8 high-growth accounts.', at: '09:00' },
  { id: 'a2', tag: 'SEQ', text: '"RevOps Tech-Stack Trigger" hit 53.1% open rate.', at: '09:12' },
  { id: 'a3', tag: 'TEL', text: 'Meeting booked with Marcus Chen (Northstar Ops).', at: 'Yesterday' },
];
