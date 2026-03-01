// ─── Types ───

export type LeadStatus = 'new' | 'contacted' | 'proposal' | 'closed';

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  value: number;
  status: LeadStatus;
  notes: string;
  role: string;
  createdAt: string;
  lastContactedAt: string;
  avatarColor: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  value: number;
  status: 'active' | 'complete' | 'paused';
  progress: number;
  accentColor: string;
  tasks: ProjectTask[];
  notes: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  action: string;
  timestamp: string;
  type: 'lead' | 'project' | 'payment' | 'milestone';
}

export interface DashboardMetrics {
  pipelineValue: number;
  pipelineChange: number;
  activeLeads: number;
  newToday: number;
  winRate: number;
  prevWinRate: number;
  activeProjects: number;
  dueThisWeek: number;
}

// ─── Demo Data ───

export const AVATAR_COLORS = [
  '#6366F1', '#EC4899', '#14B8A6', '#F59E0B',
  '#8B5CF6', '#EF4444', '#06B6D4', '#84CC16',
];

export const DEMO_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'Sarah Chen',
    email: 'sarah@acmestudio.com',
    company: 'Acme Studio',
    value: 4200,
    status: 'proposal',
    notes: 'Interested in full brand identity package. Follow up Wednesday.',
    role: 'Designer',
    createdAt: '2026-02-15',
    lastContactedAt: '2026-02-25',
    avatarColor: '#6366F1',
  },
  {
    id: 'lead-2',
    name: 'Marcus Webb',
    email: 'marcus@indielabs.dev',
    company: 'Indie Labs',
    value: 1800,
    status: 'contacted',
    notes: 'Needs a quick Webflow build for product launch.',
    role: 'Developer',
    createdAt: '2026-02-18',
    lastContactedAt: '2026-02-24',
    avatarColor: '#EC4899',
  },
  {
    id: 'lead-3',
    name: 'Priya Nair',
    email: 'priya@bloomco.in',
    company: 'Bloom Co',
    value: 6500,
    status: 'new',
    notes: 'Referred by Tom. Looking for comprehensive brand strategy.',
    role: 'Brand Strategist',
    createdAt: '2026-02-26',
    lastContactedAt: '2026-02-26',
    avatarColor: '#14B8A6',
  },
  {
    id: 'lead-4',
    name: 'Tom Reid',
    email: 'tom@freightdigital.co',
    company: 'Freight Digital',
    value: 2900,
    status: 'closed',
    notes: 'Copywriting sprint completed. Invoiced and paid.',
    role: 'Writer',
    createdAt: '2026-01-10',
    lastContactedAt: '2026-02-20',
    avatarColor: '#F59E0B',
  },
  {
    id: 'lead-5',
    name: 'Aiko Sato',
    email: 'aiko@studiolunar.jp',
    company: 'Studio Lunar',
    value: 3400,
    status: 'contacted',
    notes: 'Illustration project for mobile app. Sent portfolio samples.',
    role: 'Illustrator',
    createdAt: '2026-02-20',
    lastContactedAt: '2026-02-23',
    avatarColor: '#8B5CF6',
  },
  {
    id: 'lead-6',
    name: 'Leo Martinez',
    email: 'leo@greenfield.io',
    company: 'Greenfield',
    value: 5200,
    status: 'new',
    notes: 'E-commerce redesign project. Initial consultation scheduled.',
    role: 'Product Designer',
    createdAt: '2026-02-27',
    lastContactedAt: '2026-02-27',
    avatarColor: '#EF4444',
  },
  {
    id: 'lead-7',
    name: 'Nina Petrov',
    email: 'nina@crafthq.co',
    company: 'CraftHQ',
    value: 2100,
    status: 'proposal',
    notes: 'Social media content package. Proposal sent yesterday.',
    role: 'Content Creator',
    createdAt: '2026-02-14',
    lastContactedAt: '2026-02-26',
    avatarColor: '#06B6D4',
  },
  {
    id: 'lead-8',
    name: 'James Okafor',
    email: 'james@boldtype.ng',
    company: 'BoldType',
    value: 3800,
    status: 'new',
    notes: 'Landing page design + development. Hot lead.',
    role: 'Designer',
    createdAt: '2026-02-27',
    lastContactedAt: '2026-02-27',
    avatarColor: '#84CC16',
  },
  {
    id: 'lead-9',
    name: 'Elise Dumont',
    email: 'elise@archway.fr',
    company: 'Archway Studios',
    value: 4600,
    status: 'contacted',
    notes: 'Website rebuild with CMS integration. Very responsive.',
    role: 'Creative Director',
    createdAt: '2026-02-19',
    lastContactedAt: '2026-02-25',
    avatarColor: '#6366F1',
  },
  {
    id: 'lead-10',
    name: 'Ravi Sharma',
    email: 'ravi@pixelmint.in',
    company: 'PixelMint',
    value: 1500,
    status: 'closed',
    notes: 'Logo design delivered. Great feedback.',
    role: 'Founder',
    createdAt: '2026-01-20',
    lastContactedAt: '2026-02-15',
    avatarColor: '#EC4899',
  },
  {
    id: 'lead-11',
    name: 'Chloe Park',
    email: 'chloe@wavelength.kr',
    company: 'Wavelength',
    value: 2800,
    status: 'closed',
    notes: 'Newsletter design system complete.',
    role: 'Marketing Lead',
    createdAt: '2026-01-05',
    lastContactedAt: '2026-02-10',
    avatarColor: '#14B8A6',
  },
  {
    id: 'lead-12',
    name: 'Daniel Cross',
    email: 'daniel@forgeui.com',
    company: 'ForgeUI',
    value: 3200,
    status: 'new',
    notes: 'UI component library consultation.',
    role: 'Engineering Lead',
    createdAt: '2026-02-27',
    lastContactedAt: '2026-02-27',
    avatarColor: '#F59E0B',
  },
];

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Brand Identity — Bloom Co',
    client: 'Bloom Co',
    value: 6500,
    status: 'active',
    progress: 60,
    accentColor: '#00F5A0',
    tasks: [
      { id: 't1', title: 'Discovery & Research', completed: true },
      { id: 't2', title: 'Moodboard & Direction', completed: true },
      { id: 't3', title: 'Logo Design', completed: true },
      { id: 't4', title: 'Brand Guidelines', completed: false },
      { id: 't5', title: 'Deliverables Package', completed: false },
    ],
    notes: 'Priya wants earth tones with modern typography. Key deliverables include logo suite, color palette, typography scale, and brand guidelines PDF.',
    createdAt: '2026-02-15',
  },
  {
    id: 'proj-2',
    name: 'Webflow Site — Indie Labs',
    client: 'Indie Labs',
    value: 3200,
    status: 'active',
    progress: 30,
    accentColor: '#6366F1',
    tasks: [
      { id: 't6', title: 'Wireframes', completed: true },
      { id: 't7', title: 'Visual Design', completed: false },
      { id: 't8', title: 'Webflow Development', completed: false },
      { id: 't9', title: 'Content Population', completed: false },
      { id: 't10', title: 'QA & Launch', completed: false },
    ],
    notes: 'Product launch landing page. Marcus prefers minimal design with bold typography. Deadline: March 15.',
    createdAt: '2026-02-18',
  },
  {
    id: 'proj-3',
    name: 'Copywriting Sprint — Acme',
    client: 'Acme Studio',
    value: 1400,
    status: 'complete',
    progress: 100,
    accentColor: '#FFB547',
    tasks: [
      { id: 't11', title: 'Content Audit', completed: true },
      { id: 't12', title: 'Homepage Copy', completed: true },
      { id: 't13', title: 'About Page Copy', completed: true },
      { id: 't14', title: 'Product Descriptions', completed: true },
    ],
    notes: 'Delivered all copy on time. Sarah was very happy with the tone of voice. May lead to additional work.',
    createdAt: '2026-01-10',
  },
  {
    id: 'proj-4',
    name: 'E-commerce Redesign — Greenfield',
    client: 'Greenfield',
    value: 5200,
    status: 'active',
    progress: 15,
    accentColor: '#EC4899',
    tasks: [
      { id: 't15', title: 'Competitor Analysis', completed: true },
      { id: 't16', title: 'UX Audit', completed: false },
      { id: 't17', title: 'Design System', completed: false },
      { id: 't18', title: 'Page Templates', completed: false },
      { id: 't19', title: 'Developer Handoff', completed: false },
    ],
    notes: 'Large scope project. Leo wants a premium feel with fast checkout flow.',
    createdAt: '2026-02-27',
  },
  {
    id: 'proj-5',
    name: 'Newsletter System — Wavelength',
    client: 'Wavelength',
    value: 2800,
    status: 'complete',
    progress: 100,
    accentColor: '#14B8A6',
    tasks: [
      { id: 't20', title: 'Template Design', completed: true },
      { id: 't21', title: 'Responsive Testing', completed: true },
      { id: 't22', title: 'Style Guide', completed: true },
    ],
    notes: 'Chloe loved the modular template system. Reusable blocks for different content types.',
    createdAt: '2026-01-05',
  },
];

export const DEMO_ACTIVITIES: Activity[] = [
  { id: 'a1', action: 'New lead added: Daniel Cross from ForgeUI', timestamp: '2 min ago', type: 'lead' },
  { id: 'a2', action: 'James Okafor moved to New pipeline', timestamp: '15 min ago', type: 'lead' },
  { id: 'a3', action: 'Completed task "Discovery & Research" in Bloom Co project', timestamp: '1 hour ago', type: 'milestone' },
  { id: 'a4', action: 'Proposal sent to Sarah Chen — $4,200', timestamp: '2 hours ago', type: 'lead' },
  { id: 'a5', action: 'Payment received from Tom Reid — $2,900', timestamp: '5 hours ago', type: 'payment' },
  { id: 'a6', action: 'Project started: E-commerce Redesign — Greenfield', timestamp: '1 day ago', type: 'project' },
  { id: 'a7', action: 'Aiko Sato replied to follow-up email', timestamp: '1 day ago', type: 'lead' },
  { id: 'a8', action: 'Invoice generated for Copywriting Sprint — Acme', timestamp: '2 days ago', type: 'payment' },
];

export const DEMO_METRICS: DashboardMetrics = {
  pipelineValue: 24800,
  pipelineChange: 12,
  activeLeads: 12,
  newToday: 3,
  winRate: 68,
  prevWinRate: 54,
  activeProjects: 5,
  dueThisWeek: 2,
};

export const REVENUE_DATA = [
  { month: 'Sep', value: 4200 },
  { month: 'Oct', value: 6800 },
  { month: 'Nov', value: 5400 },
  { month: 'Dec', value: 8200 },
  { month: 'Jan', value: 7100 },
  { month: 'Feb', value: 9800 },
];
