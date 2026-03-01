'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { TrendingUp, Users, Target, FolderKanban } from 'lucide-react';
import { useStore } from '@/store';

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const motionVal = useMotionValue(0);
    const spring = useSpring(motionVal, { stiffness: 50, damping: 20 });

    useEffect(() => {
        if (isInView) {
            animate(motionVal, value, { duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] });
        }
    }, [isInView, value, motionVal]);

    useEffect(() => {
        const unsubscribe = spring.on('change', (v) => {
            if (ref.current) {
                if (prefix === '$') {
                    ref.current.textContent = `$${Math.round(v).toLocaleString()}`;
                } else if (suffix === '%') {
                    ref.current.textContent = `${Math.round(v)}%`;
                } else {
                    ref.current.textContent = `${Math.round(v)}`;
                }
            }
        });
        return unsubscribe;
    }, [spring, prefix, suffix]);

    return <span ref={ref}>0</span>;
}

const cards = [
    {
        label: 'Pipeline Value',
        key: 'pipelineValue' as const,
        prefix: '$',
        suffix: '',
        subKey: 'pipelineChange' as const,
        subLabel: 'this month',
        subPrefix: '↑ +',
        subSuffix: '%',
        icon: TrendingUp,
        trend: 'up' as const,
    },
    {
        label: 'Active Leads',
        key: 'activeLeads' as const,
        prefix: '',
        suffix: '',
        subKey: 'newToday' as const,
        subLabel: 'new today',
        subPrefix: '',
        subSuffix: '',
        icon: Users,
        trend: 'up' as const,
    },
    {
        label: 'Win Rate',
        key: 'winRate' as const,
        prefix: '',
        suffix: '%',
        subKey: 'prevWinRate' as const,
        subLabel: '',
        subPrefix: '↑ from ',
        subSuffix: '%',
        icon: Target,
        trend: 'up' as const,
    },
    {
        label: 'Active Projects',
        key: 'activeProjects' as const,
        prefix: '',
        suffix: '',
        subKey: 'dueThisWeek' as const,
        subLabel: 'due this week',
        subPrefix: '',
        subSuffix: '',
        icon: FolderKanban,
        trend: 'neutral' as const,
    },
];

export default function MetricCards() {
    const metrics = useStore((s) => s.metrics);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, i) => {
                const Icon = card.icon;
                const subVal = metrics[card.subKey];
                return (
                    <motion.div
                        key={card.key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="group relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 hover:border-[var(--border-hover)] transition-all duration-200"
                    >
                        {/* Hover glow */}
                        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{ boxShadow: '0 0 30px rgba(0, 245, 160, 0.06)' }}
                        />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                                    {card.label}
                                </span>
                                <div className="w-8 h-8 rounded-lg bg-[var(--accent-mint-dim)] flex items-center justify-center">
                                    <Icon size={16} className="text-[var(--accent-mint)]" />
                                </div>
                            </div>

                            <div className="font-clash text-3xl font-bold text-[var(--text-primary)] mb-1">
                                <AnimatedNumber value={metrics[card.key]} prefix={card.prefix} suffix={card.suffix} />
                            </div>

                            <div className="flex items-center gap-1.5 text-xs">
                                <span className={card.trend === 'up' ? 'text-[var(--accent-mint)]' : 'text-[var(--accent-amber)]'}>
                                    {card.subPrefix}{typeof subVal === 'number' ? subVal : ''}{card.subSuffix}
                                </span>
                                {card.subLabel && (
                                    <span className="text-[var(--text-muted)]">{card.subLabel}</span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
