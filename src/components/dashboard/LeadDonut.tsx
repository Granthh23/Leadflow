'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useStore } from '@/store';

const STATUS_COLORS: Record<string, string> = {
    new: '#00F5A0',
    contacted: '#6366F1',
    proposal: '#FFB547',
    closed: '#6B7280',
};

const STATUS_LABELS: Record<string, string> = {
    new: 'New',
    contacted: 'Contacted',
    proposal: 'Proposal',
    closed: 'Closed',
};

export default function LeadDonut() {
    const leads = useStore((s) => s.leads);

    const statusCounts = leads.reduce((acc, lead) => {
        acc[lead.status] = (acc[lead.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const data = Object.entries(statusCounts).map(([status, count]) => ({
        name: STATUS_LABELS[status] || status,
        value: count,
        color: STATUS_COLORS[status] || '#6B7280',
    }));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6"
        >
            <h3 className="font-clash text-lg font-semibold text-[var(--text-primary)] mb-4">
                Lead Status
            </h3>

            <div className="relative h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="font-clash text-3xl font-bold text-[var(--text-primary)]">
                        {leads.length}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">Total Leads</span>
                </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                        <div
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="text-xs text-[var(--text-muted)]">{item.name}</span>
                        <span className="text-xs font-semibold text-[var(--text-primary)] ml-auto">
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
