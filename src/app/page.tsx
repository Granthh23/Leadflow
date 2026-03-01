'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Target,
  FolderKanban,
  TrendingUp,
  Users,
  DollarSign,
  Heart,
  UserPlus,
  Kanban,
  BadgeDollarSign,
  BarChart3,
  Clock,
  Shield,
  Zap,
  Star,
  ChevronRight,
} from 'lucide-react';
import Button from '@/components/ui/Button';

// ─── Data ───────────────────────────────────────────

const features = [
  {
    icon: Target,
    title: 'Lead Tracking',
    desc: 'Organize leads in a visual Kanban board. Drag, drop, and close deals with clarity.',
  },
  {
    icon: FolderKanban,
    title: 'Project Pipeline',
    desc: 'Track active projects, tasks, and deliverables in one calm, focused workspace.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Insights',
    desc: 'See your pipeline value, win rate, and revenue trends at a glance.',
  },
];

const stats = [
  { icon: Users, value: 2400, suffix: '+', label: 'Freelancers' },
  { icon: DollarSign, value: 12, suffix: 'M+', label: 'Revenue Tracked' },
  { icon: Heart, value: 98, suffix: '%', label: 'Satisfaction' },
  { icon: Zap, value: 50, suffix: '%', label: 'Time Saved' },
];

const steps = [
  {
    icon: UserPlus,
    num: '01',
    title: 'Add Your Leads',
    desc: 'Import or manually add leads. Capture name, email, value, and source in seconds.',
  },
  {
    icon: Kanban,
    num: '02',
    title: 'Track on the Board',
    desc: 'Visualize your pipeline with Kanban columns. Drag leads through stages effortlessly.',
  },
  {
    icon: BadgeDollarSign,
    num: '03',
    title: 'Close & Get Paid',
    desc: 'Mark deals as won, track revenue, and watch your business grow with clear insights.',
  },
];

const testimonials = [
  {
    quote:
      "LeadFlow completely changed how I manage my freelance pipeline. I went from losing track of leads to closing 3x more deals every month.",
    name: 'Sarah Chen',
    role: 'Brand Designer',
    initials: 'SC',
  },
  {
    quote:
      "The clean UI and Kanban board are exactly what I needed. No bloat, no complexity — just a calm way to run my business.",
    name: 'Marcus Rivera',
    role: 'Web Developer',
    initials: 'MR',
  },
  {
    quote:
      "Revenue insights alone are worth it. I can finally see which lead sources bring the best ROI. Incredible tool for solopreneurs.",
    name: 'Aisha Patel',
    role: 'Marketing Consultant',
    initials: 'AP',
  },
];

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Resources: ['Documentation', 'Blog', 'Templates', 'Community'],
  Company: ['About', 'Careers', 'Contact', 'Privacy'],
};

// ─── Animated Counter Component ─────────────────────

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate(count, value, { duration: 2, ease: 'easeOut' });
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [count, value]);

  return (
    <span ref={ref} className="flex items-baseline gap-0.5">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

// ─── Main Page ──────────────────────────────────────

export default function HeroPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-deep)] relative overflow-hidden">
      {/* Animated Orbs */}
      <div className="orb orb-mint w-[500px] h-[500px] top-[-100px] right-[-100px]" />
      <div className="orb orb-amber w-[400px] h-[400px] bottom-[10%] left-[-80px]" />
      <div className="orb orb-mint-2 w-[300px] h-[300px] top-[40%] right-[20%]" />

      {/* SVG Grid Background */}
      <div className="absolute inset-0 z-0" style={{ opacity: 0.04 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F0F2F7" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* ─── Nav ─── */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent-mint)] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 4V20H8V14C8 14 10 10 14 10C18 10 20 14 20 14"
                stroke="#0D0F14"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-clash text-lg font-semibold text-[var(--text-primary)]">
            LeadFlow
          </span>
        </div>
        <Link href="/login">
          <Button variant="ghost" size="sm">
            Log In
          </Button>
        </Link>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 pt-20 md:pt-32 pb-20 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="font-clash text-5xl md:text-7xl font-bold text-[var(--text-primary)] leading-[1.1] tracking-tight">
            Your freelance pipeline,{' '}
            <span className="text-[var(--accent-mint)]">finally calm.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-lg text-[var(--text-muted)] max-w-xl mt-6 leading-relaxed"
        >
          LeadFlow tracks leads, projects, and revenue — so you can focus on the work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex items-center gap-4 mt-10"
        >
          <Link href="/dashboard">
            <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
              Start Free
            </Button>
          </Link>
          <Link href="/leads">
            <Button variant="ghost" size="lg">
              See Demo
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* ─── Feature Cards ─── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group bg-[var(--bg-surface)]/80 backdrop-blur-xl border border-[var(--border-subtle)] rounded-2xl p-6 hover:border-[var(--border-hover)] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,245,160,0.06)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-mint-dim)] flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_rgba(0,245,160,0.15)] transition-shadow duration-300">
                  <Icon size={20} className="text-[var(--accent-mint)]" />
                </div>
                <h3 className="font-clash text-lg font-semibold text-[var(--text-primary)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── Live Stats / Social Proof Bar ─── */}
      <section className="relative z-10 py-16 border-t border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[var(--accent-mint-dim)] flex items-center justify-center mb-3">
                    <Icon size={22} className="text-[var(--accent-mint)]" />
                  </div>
                  <span className="font-clash text-3xl md:text-4xl font-bold text-[var(--text-primary)]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-sm text-[var(--text-muted)] mt-1">{stat.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Dashboard Preview ─── */}
      <section className="relative z-10 py-24 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-14"
        >
          <h2 className="font-clash text-3xl md:text-5xl font-bold text-[var(--text-primary)]">
            Everything at a <span className="text-[var(--accent-mint)]">glance</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg mt-4 max-w-2xl mx-auto">
            A beautifully designed dashboard that gives you a complete overview of your freelance business — metrics, charts, and activity in one place.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="float-preview"
        >
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 md:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.3)]">
            {/* Mock Dashboard Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-clash text-xl font-semibold text-[var(--text-primary)]">Dashboard</div>
                <div className="text-sm text-[var(--text-muted)]">Welcome back, Jane</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--accent-mint-dim)] flex items-center justify-center text-xs font-semibold text-[var(--accent-mint)]">JD</div>
              </div>
            </div>

            {/* Mock Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Total Leads', value: '142', icon: Target, change: '+12%' },
                { label: 'Pipeline Value', value: '$48.5K', icon: DollarSign, change: '+8%' },
                { label: 'Win Rate', value: '68%', icon: TrendingUp, change: '+5%' },
                { label: 'Avg Deal Time', value: '14d', icon: Clock, change: '-2d' },
              ].map((metric) => {
                const MIcon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MIcon size={14} className="text-[var(--accent-mint)]" />
                      <span className="text-xs text-[var(--text-muted)]">{metric.label}</span>
                    </div>
                    <div className="font-clash text-xl font-bold text-[var(--text-primary)]">
                      {metric.value}
                    </div>
                    <span className="text-xs text-[var(--accent-mint)]">{metric.change}</span>
                  </div>
                );
              })}
            </div>

            {/* Mock Chart Area */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-3 bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-subtle)] h-44">
                <div className="text-sm font-semibold text-[var(--text-primary)] mb-3">Revenue Overview</div>
                <div className="flex items-end gap-2 h-24">
                  {[35, 50, 40, 65, 55, 80, 70, 90, 75, 95, 85, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md"
                      style={{
                        height: `${h}%`,
                        background: i >= 10
                          ? 'var(--accent-mint)'
                          : 'var(--accent-mint-dim)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="md:col-span-2 bg-[var(--bg-elevated)] rounded-xl p-5 border border-[var(--border-subtle)] h-44">
                <div className="text-sm font-semibold text-[var(--text-primary)] mb-3">Lead Sources</div>
                <div className="flex items-center justify-center h-24">
                  <div className="w-24 h-24 rounded-full border-[6px] border-[var(--accent-mint)] border-t-[var(--accent-amber)] border-r-[var(--accent-mint-dim)] relative flex items-center justify-center">
                    <span className="font-clash text-lg font-bold text-[var(--text-primary)]">142</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="relative z-10 py-24 bg-[var(--bg-surface)]/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[var(--accent-mint)] tracking-wider uppercase mb-3 block">
              Simple as 1-2-3
            </span>
            <h2 className="font-clash text-3xl md:text-5xl font-bold text-[var(--text-primary)]">
              How it works
            </h2>
            <p className="text-[var(--text-muted)] text-lg mt-4 max-w-xl mx-auto">
              Get set up in minutes. No complex onboarding, no learning curve — just results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="relative text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[var(--accent-mint-dim)] flex items-center justify-center mx-auto mb-5 relative">
                    <Icon size={28} className="text-[var(--accent-mint)]" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[var(--accent-mint)] text-[#0D0F14] text-xs font-bold flex items-center justify-center">
                      {step.num}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-[2px]">
                      <div className="w-full h-full bg-gradient-to-r from-[var(--accent-mint)] to-[var(--accent-mint-dim)] opacity-30 rounded-full" />
                    </div>
                  )}
                  <h3 className="font-clash text-xl font-semibold text-[var(--text-primary)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs mx-auto">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="relative z-10 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[var(--accent-mint)] tracking-wider uppercase mb-3 block">
              Testimonials
            </span>
            <h2 className="font-clash text-3xl md:text-5xl font-bold text-[var(--text-primary)]">
              Loved by freelancers
            </h2>
            <p className="text-[var(--text-muted)] text-lg mt-4 max-w-xl mx-auto">
              Hear from freelancers who transformed their business with LeadFlow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="glass-card p-6 flex flex-col"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      size={14}
                      className="text-[var(--accent-amber)] fill-[var(--accent-amber)]"
                    />
                  ))}
                </div>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent-mint-dim)] flex items-center justify-center">
                    <span className="text-sm font-semibold text-[var(--accent-mint)]">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{t.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Extra Features Grid ─── */}
      <section className="relative z-10 py-24 bg-[var(--bg-surface)]/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-[var(--accent-mint)] tracking-wider uppercase mb-3 block">
              Why LeadFlow?
            </span>
            <h2 className="font-clash text-3xl md:text-5xl font-bold text-[var(--text-primary)]">
              Built for how you work
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Zap, title: 'Lightning Fast', desc: 'Optimized for speed. Every action feels instant with zero loading delays.' },
              { icon: Shield, title: 'Privacy First', desc: 'Your data stays yours. End-to-end encryption and zero third-party tracking.' },
              { icon: BarChart3, title: 'Smart Analytics', desc: 'AI-powered insights that help you understand which leads convert best.' },
              { icon: FolderKanban, title: 'Project Boards', desc: 'Manage deliverables alongside leads for a complete business view.' },
              { icon: Clock, title: 'Time Tracking', desc: 'Log hours directly in projects and generate invoices automatically.' },
              { icon: Users, title: 'Team Ready', desc: 'Invite collaborators and manage permissions as your business scales.' },
            ].map((item, i) => {
              const FIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group bg-[var(--bg-surface)]/80 backdrop-blur-xl border border-[var(--border-subtle)] rounded-2xl p-6 hover:border-[var(--border-hover)] transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,245,160,0.06)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-mint-dim)] flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_rgba(0,245,160,0.15)] transition-shadow duration-300">
                    <FIcon size={20} className="text-[var(--accent-mint)]" />
                  </div>
                  <h3 className="font-clash text-lg font-semibold text-[var(--text-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="gradient-cta rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            {/* Decorative dots */}
            <div className="absolute top-6 right-8 w-20 h-20 opacity-20">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(16)].map((_, di) => (
                  <div key={di} className="w-1.5 h-1.5 rounded-full bg-[#0D0F14]" />
                ))}
              </div>
            </div>

            <h2 className="font-clash text-3xl md:text-5xl font-bold text-[#0D0F14] mb-4">
              Ready to simplify your pipeline?
            </h2>
            <p className="text-[#0D0F14]/70 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of freelancers who manage their business with calm confidence.
            </p>
            <Link href="/dashboard">
              <Button
                variant="ghost"
                size="lg"
                icon={<ChevronRight size={18} />}
                className="!bg-[#0D0F14] !text-[var(--accent-mint)] !border-none hover:!shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
              >
                Get Started for Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="relative z-10 border-t border-[var(--border-subtle)] pt-16 pb-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Logo Column */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-mint)] flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 4V20H8V14C8 14 10 10 14 10C18 10 20 14 20 14"
                      stroke="#0D0F14"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="font-clash text-lg font-semibold text-[var(--text-primary)]">
                  LeadFlow
                </span>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                The calm CRM for freelancers who mean business.
              </p>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-clash text-sm font-semibold text-[var(--text-primary)] mb-4 uppercase tracking-wider">
                  {category}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer-link">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[var(--border-subtle)] gap-4">
            <p className="text-xs text-[var(--text-dim)]">
              © {new Date().getFullYear()} LeadFlow. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="footer-link text-xs">Privacy Policy</a>
              <a href="#" className="footer-link text-xs">Terms of Service</a>
              <a href="#" className="footer-link text-xs">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
