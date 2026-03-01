'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import { useStore } from '@/store';
import { Lead, LeadStatus } from '@/lib/data';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { useToastStore } from '@/components/ui/Toast';

const COLUMNS: { status: LeadStatus; label: string }[] = [
    { status: 'new', label: 'New' },
    { status: 'contacted', label: 'Contacted' },
    { status: 'proposal', label: 'Proposal' },
    { status: 'closed', label: 'Closed' },
];

function LeadCard({ lead, onDragStart }: { lead: Lead; onDragStart: (e: React.DragEvent, lead: Lead) => void }) {
    const daysSince = Math.max(1, Math.floor((Date.now() - new Date(lead.lastContactedAt).getTime()) / 86400000));
    const setSelectedLead = useStore((s) => s.setSelectedLead);

    return (
        <motion.div
            layout
            layoutId={lead.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            draggable
            onDragStart={(e) => onDragStart(e as unknown as React.DragEvent, lead)}
            onClick={() => setSelectedLead(lead.id)}
            className="group bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-[var(--accent-mint-glow)] hover:shadow-[0_0_24px_rgba(0,245,160,0.08)] transition-all duration-200"
        >
            <div className="flex items-start gap-3">
                <Avatar name={lead.name} color={lead.avatarColor} size="sm" />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-[var(--text-primary)] truncate">
                            {lead.name}
                        </h4>
                        <GripVertical
                            size={14}
                            className="text-[var(--text-dim)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        />
                    </div>
                    <p className="text-xs text-[var(--text-muted)] truncate">{lead.company}</p>
                </div>
            </div>

            <div className="flex items-center justify-between mt-3">
                <Badge variant="amber">${lead.value.toLocaleString()}</Badge>
                <span className="text-[10px] text-[var(--text-dim)]">
                    {daysSince}d ago
                </span>
            </div>
        </motion.div>
    );
}

export default function KanbanBoard({ filteredLeads }: { filteredLeads?: Lead[] }) {
    const allLeads = useStore((s) => s.leads);
    const leads = filteredLeads || allLeads;
    const moveLead = useStore((s) => s.moveLead);
    const addToast = useToastStore((s) => s.addToast);
    const [dragOverCol, setDragOverCol] = useState<LeadStatus | null>(null);

    const handleDragStart = useCallback((e: React.DragEvent, lead: Lead) => {
        e.dataTransfer.setData('text/plain', lead.id);
        e.dataTransfer.effectAllowed = 'move';
    }, []);

    const handleDragOver = useCallback((e: React.DragEvent, status: LeadStatus) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverCol(status);
    }, []);

    const handleDragLeave = useCallback(() => {
        setDragOverCol(null);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent, status: LeadStatus) => {
            e.preventDefault();
            const leadId = e.dataTransfer.getData('text/plain');
            if (leadId) {
                const lead = allLeads.find((l) => l.id === leadId);
                moveLead(leadId, status);
                if (lead) {
                    addToast({
                        message: `${lead.name} moved to ${status.charAt(0).toUpperCase() + status.slice(1)}`,
                        type: status === 'closed' ? 'success' : 'info',
                    });
                }
            }
            setDragOverCol(null);
        },
        [moveLead, addToast, allLeads]
    );

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLUMNS.map((col) => {
                const columnLeads = leads.filter((l) => l.status === col.status);
                const isDragOver = dragOverCol === col.status;

                return (
                    <div
                        key={col.status}
                        onDragOver={(e) => handleDragOver(e, col.status)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, col.status)}
                        className={`
              rounded-2xl p-3 min-h-[300px] transition-all duration-200
              ${isDragOver
                                ? 'bg-[var(--accent-mint-dim)] border-2 border-dashed border-[var(--accent-mint)]'
                                : 'bg-[var(--bg-deep)] border border-[var(--border-subtle)]'
                            }
            `}
                    >
                        {/* Column header */}
                        <div className="flex items-center justify-between mb-4 px-1">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-2 h-2 rounded-full"
                                    style={{
                                        backgroundColor:
                                            col.status === 'new' ? '#00F5A0'
                                                : col.status === 'contacted' ? '#6366F1'
                                                    : col.status === 'proposal' ? '#FFB547'
                                                        : '#6B7280',
                                    }}
                                />
                                <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                                    {col.label}
                                </h3>
                            </div>
                            <span className="text-xs text-[var(--text-dim)] font-medium">
                                {columnLeads.length}
                            </span>
                        </div>

                        {/* Cards */}
                        <div className="space-y-2.5">
                            <AnimatePresence mode="popLayout">
                                {columnLeads.map((lead) => (
                                    <LeadCard key={lead.id} lead={lead} onDragStart={handleDragStart} />
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
