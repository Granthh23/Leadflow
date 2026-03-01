'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Building, DollarSign, Calendar, Clock, User, Save } from 'lucide-react';
import { useStore } from '@/store';
import { LeadStatus } from '@/lib/data';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useToastStore } from '@/components/ui/Toast';

const STATUS_OPTIONS: { value: LeadStatus; label: string; color: string }[] = [
    { value: 'new', label: 'New', color: '#00F5A0' },
    { value: 'contacted', label: 'Contacted', color: '#6366F1' },
    { value: 'proposal', label: 'Proposal', color: '#FFB547' },
    { value: 'closed', label: 'Closed', color: '#6B7280' },
];

const STATUS_BADGE: Record<string, 'mint' | 'amber' | 'muted'> = {
    new: 'mint',
    contacted: 'amber',
    proposal: 'amber',
    closed: 'muted',
};

export default function LeadDetailSheet() {
    const selectedLead = useStore((s) => s.selectedLead);
    const setSelectedLead = useStore((s) => s.setSelectedLead);
    const leads = useStore((s) => s.leads);
    const moveLead = useStore((s) => s.moveLead);
    const updateLead = useStore((s) => s.updateLead);
    const addToast = useToastStore((s) => s.addToast);

    const lead = leads.find((l) => l.id === selectedLead);

    const [editNotes, setEditNotes] = useState('');
    const [notesChanged, setNotesChanged] = useState(false);

    useEffect(() => {
        if (lead) {
            setEditNotes(lead.notes);
            setNotesChanged(false);
        }
    }, [lead]);

    if (!lead) return null;

    const handleStatusChange = (newStatus: LeadStatus) => {
        if (newStatus !== lead.status) {
            moveLead(lead.id, newStatus);
            addToast({
                message: `${lead.name} moved to ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`,
                type: newStatus === 'closed' ? 'success' : 'info',
            });
        }
    };

    const handleSaveNotes = () => {
        updateLead(lead.id, { notes: editNotes });
        setNotesChanged(false);
        addToast({ message: 'Notes saved', type: 'success' });
    };

    const daysSinceCreated = Math.max(1, Math.floor((Date.now() - new Date(lead.createdAt).getTime()) / 86400000));
    const daysSinceContact = Math.max(1, Math.floor((Date.now() - new Date(lead.lastContactedAt).getTime()) / 86400000));

    return (
        <AnimatePresence>
            {selectedLead && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedLead(null)}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-lg bg-[var(--bg-surface)]/90 backdrop-blur-xl border-l border-[var(--border-subtle)] overflow-y-auto"
                    >
                        <div className="p-6">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <Avatar name={lead.name} color={lead.avatarColor} size="lg" />
                                    <div>
                                        <h2 className="font-clash text-xl font-bold text-[var(--text-primary)]">
                                            {lead.name}
                                        </h2>
                                        <p className="text-sm text-[var(--text-muted)]">{lead.company}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedLead(null)}
                                    className="w-8 h-8 rounded-lg bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Status Changer */}
                            <div className="mb-6">
                                <label className="text-[10px] font-semibold text-[var(--text-dim)] uppercase tracking-wider mb-2 block">
                                    Pipeline Stage
                                </label>
                                <div className="flex items-center gap-2">
                                    {STATUS_OPTIONS.map((opt) => (
                                        <button
                                            key={opt.value}
                                            onClick={() => handleStatusChange(opt.value)}
                                            className={`
                                                flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border
                                                ${lead.status === opt.value
                                                    ? 'border-current bg-[var(--accent-mint-dim)]'
                                                    : 'border-[var(--border-subtle)] bg-[var(--bg-deep)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)]'
                                                }
                                            `}
                                            style={lead.status === opt.value ? { color: opt.color } : undefined}
                                        >
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: opt.color }}
                                            />
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Value */}
                            <div className="bg-[var(--bg-deep)] border border-[var(--border-subtle)] rounded-2xl p-5 mb-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-semibold text-[var(--text-dim)] uppercase tracking-wider">Deal Value</span>
                                    <Badge variant={STATUS_BADGE[lead.status]}>{lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}</Badge>
                                </div>
                                <p className="font-clash text-3xl font-bold text-[var(--accent-amber)] mt-2">
                                    ${lead.value.toLocaleString()}
                                </p>
                            </div>

                            {/* Info Grid */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {[
                                    { icon: Mail, label: 'Email', value: lead.email },
                                    { icon: User, label: 'Role', value: lead.role },
                                    { icon: Building, label: 'Company', value: lead.company },
                                    { icon: DollarSign, label: 'Value', value: `$${lead.value.toLocaleString()}` },
                                    { icon: Calendar, label: 'Created', value: `${daysSinceCreated}d ago` },
                                    { icon: Clock, label: 'Last Contact', value: `${daysSinceContact}d ago` },
                                ].map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div
                                            key={item.label}
                                            className="bg-[var(--bg-deep)] border border-[var(--border-subtle)] rounded-xl p-3"
                                        >
                                            <div className="flex items-center gap-1.5 mb-1">
                                                <Icon size={12} className="text-[var(--text-dim)]" />
                                                <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider font-medium">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <p className="text-sm text-[var(--text-primary)] font-medium truncate">
                                                {item.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Notes */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <label className="text-[10px] font-semibold text-[var(--text-dim)] uppercase tracking-wider">
                                        Notes
                                    </label>
                                    {notesChanged && (
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            onClick={handleSaveNotes}
                                            className="flex items-center gap-1 text-[10px] text-[var(--accent-mint)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                                        >
                                            <Save size={10} />
                                            Save
                                        </motion.button>
                                    )}
                                </div>
                                <textarea
                                    value={editNotes}
                                    onChange={(e) => {
                                        setEditNotes(e.target.value);
                                        setNotesChanged(true);
                                    }}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)] focus:outline-none transition-all resize-none"
                                />
                            </div>

                            {/* Timeline info */}
                            <div className="bg-[var(--bg-deep)] border border-[var(--border-subtle)] rounded-2xl p-4">
                                <p className="text-[10px] font-semibold text-[var(--text-dim)] uppercase tracking-wider mb-3">
                                    Activity
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[var(--accent-mint)]" />
                                        <div>
                                            <p className="text-xs text-[var(--text-primary)]">
                                                Created on {new Date(lead.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[var(--accent-amber)]" />
                                        <div>
                                            <p className="text-xs text-[var(--text-primary)]">
                                                Last contacted {new Date(lead.lastContactedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Close button */}
                            <div className="mt-6">
                                <Button
                                    variant="ghost"
                                    className="w-full justify-center"
                                    onClick={() => setSelectedLead(null)}
                                >
                                    Close
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
