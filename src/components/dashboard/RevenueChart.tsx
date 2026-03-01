'use client';

import { motion } from 'framer-motion';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { REVENUE_DATA } from '@/lib/data';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl px-4 py-2.5 shadow-xl">
            <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-0.5">{label}</p>
            <p className="font-clash text-lg font-bold text-[var(--accent-mint)]">
                ${payload[0].value.toLocaleString()}
            </p>
        </div>
    );
};

export default function RevenueChart() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-clash text-lg font-semibold text-[var(--text-primary)]">
                        Revenue Trend
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">Last 6 months</p>
                </div>
                <div className="text-right">
                    <p className="font-clash text-2xl font-bold text-[var(--text-primary)]">$41,500</p>
                    <p className="text-xs text-[var(--accent-mint)]">↑ 23% overall</p>
                </div>
            </div>

            <div className="h-[220px] -ml-2">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="mintGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#00F5A0" stopOpacity={0.3} />
                                <stop offset="100%" stopColor="#00F5A0" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6B7280', fontSize: 11 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#3D4350', fontSize: 10 }}
                            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                            width={45}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={false} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#00F5A0"
                            strokeWidth={2.5}
                            fill="url(#mintGradient)"
                            dot={false}
                            activeDot={{
                                r: 5,
                                fill: '#00F5A0',
                                stroke: '#0D0F14',
                                strokeWidth: 2,
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
