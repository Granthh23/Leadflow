'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';

const TYPE_COLORS: Record<string, string> = {
    lead: '#00F5A0',
    project: '#6366F1',
    payment: '#FFB547',
    milestone: '#EC4899',
};

export default function ActivityFeed() {
    const activities = useStore((s) => s.activities);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6"
        >
            <h3 className="font-clash text-lg font-semibold text-[var(--text-primary)] mb-5">
                Recent Activity
            </h3>

            <div className="space-y-0">
                {activities.slice(0, 8).map((activity, i) => (
                    <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.7 + i * 0.08, ease: 'easeOut' }}
                        className="flex items-start gap-3 py-3 relative"
                    >
                        {/* Timeline line */}
                        {i < activities.length - 1 && (
                            <div className="absolute left-[7px] top-[28px] bottom-[-4px] w-px bg-[var(--border-subtle)]" />
                        )}

                        {/* Dot */}
                        <div
                            className="w-[15px] h-[15px] rounded-full flex-shrink-0 mt-0.5 border-2 border-[var(--bg-surface)]"
                            style={{ backgroundColor: TYPE_COLORS[activity.type] || '#6B7280' }}
                        />

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-[var(--text-primary)] leading-snug">
                                {activity.action}
                            </p>
                            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                                {activity.timestamp}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
