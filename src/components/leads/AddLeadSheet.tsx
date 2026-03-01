'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '@/store';
import { LeadStatus, AVATAR_COLORS } from '@/lib/data';
import Button from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { useToastStore } from '@/components/ui/Toast';

export default function AddLeadSheet() {
    const addLeadOpen = useStore((s) => s.addLeadOpen);
    const setAddLeadOpen = useStore((s) => s.setAddLeadOpen);
    const addLead = useStore((s) => s.addLead);
    const addToast = useToastStore((s) => s.addToast);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [company, setCompany] = useState('');
    const [value, setValue] = useState('');
    const [notes, setNotes] = useState('');
    const [status, setStatus] = useState<LeadStatus>('new');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !company) return;

        addLead({
            id: `lead-${Date.now()}`,
            name,
            email,
            company,
            value: parseInt(value) || 0,
            status,
            notes,
            role: 'Prospect',
            createdAt: new Date().toISOString().split('T')[0],
            lastContactedAt: new Date().toISOString().split('T')[0],
            avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
        });

        // Reset
        setName(''); setEmail(''); setCompany('');
        setValue(''); setNotes(''); setStatus('new');
        setAddLeadOpen(false);
        addToast({ message: `Lead "${name}" added successfully!`, type: 'success' });
    };

    return (
        <AnimatePresence>
            {addLeadOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setAddLeadOpen(false)}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Sheet */}
                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-[var(--bg-surface)]/90 backdrop-blur-xl border-l border-[var(--border-subtle)] overflow-y-auto"
                    >
                        <div className="p-6">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="font-clash text-xl font-bold text-[var(--text-primary)]">
                                    Add New Lead
                                </h2>
                                <button
                                    onClick={() => setAddLeadOpen(false)}
                                    className="w-8 h-8 rounded-lg bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <Input
                                    label="Full Name"
                                    placeholder="e.g. Sarah Chen"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                                <Input
                                    label="Email"
                                    type="email"
                                    placeholder="sarah@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <Input
                                    label="Company"
                                    placeholder="Acme Studio"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    required
                                />
                                <Input
                                    label="Estimated Value ($)"
                                    type="number"
                                    placeholder="5000"
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                />

                                {/* Status Select */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                                        Status
                                    </label>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value as LeadStatus)}
                                        className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] transition-all duration-200 focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)] focus:outline-none appearance-none cursor-pointer"
                                    >
                                        <option value="new">New</option>
                                        <option value="contacted">Contacted</option>
                                        <option value="proposal">Proposal</option>
                                        <option value="closed">Closed</option>
                                    </select>
                                </div>

                                <Textarea
                                    label="Notes"
                                    placeholder="Any additional details..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={4}
                                />

                                {/* Actions */}
                                <div className="flex items-center gap-3 pt-4">
                                    <Button type="submit" variant="primary" className="flex-1">
                                        Save Lead
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => setAddLeadOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
