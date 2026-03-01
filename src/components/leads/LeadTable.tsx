'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';
import { Lead } from '@/lib/data';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

const STATUS_BADGE: Record<string, 'mint' | 'amber' | 'muted'> = {
    new: 'mint',
    contacted: 'amber',
    proposal: 'amber',
    closed: 'muted',
};

export default function LeadTable({ filteredLeads }: { filteredLeads?: Lead[] }) {
    const allLeads = useStore((s) => s.leads);
    const setSelectedLead = useStore((s) => s.setSelectedLead);
    const leads = filteredLeads || allLeads;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden"
        >
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-[var(--border-subtle)]">
                            {['Name', 'Company', 'Value', 'Status', 'Role', 'Last Contact'].map((h) => (
                                <th
                                    key={h}
                                    className="text-left px-5 py-3.5 text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((lead, i) => (
                            <motion.tr
                                key={lead.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2, delay: i * 0.03 }}
                                onClick={() => setSelectedLead(lead.id)}
                                className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-surface-hover)] transition-colors cursor-pointer"
                            >
                                <td className="px-5 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <Avatar name={lead.name} color={lead.avatarColor} size="sm" />
                                        <div>
                                            <p className="text-sm font-medium text-[var(--text-primary)]">{lead.name}</p>
                                            <p className="text-xs text-[var(--text-dim)]">{lead.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-3.5 text-sm text-[var(--text-muted)]">{lead.company}</td>
                                <td className="px-5 py-3.5">
                                    <Badge variant="amber">${lead.value.toLocaleString()}</Badge>
                                </td>
                                <td className="px-5 py-3.5">
                                    <Badge variant={STATUS_BADGE[lead.status] || 'muted'}>
                                        {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                                    </Badge>
                                </td>
                                <td className="px-5 py-3.5 text-sm text-[var(--text-muted)]">{lead.role}</td>
                                <td className="px-5 py-3.5 text-xs text-[var(--text-dim)]">
                                    {new Date(lead.lastContactedAt).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                    })}
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
