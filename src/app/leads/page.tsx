'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import KanbanBoard from '@/components/leads/KanbanBoard';
import LeadTable from '@/components/leads/LeadTable';
import AddLeadSheet from '@/components/leads/AddLeadSheet';
import LeadDetailSheet from '@/components/leads/LeadDetailSheet';
import Button from '@/components/ui/Button';
import { useStore } from '@/store';
import { LeadStatus } from '@/lib/data';

const STATUS_OPTIONS: { value: LeadStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All Status' },
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'proposal', label: 'Proposal' },
    { value: 'closed', label: 'Closed' },
];

const SORT_OPTIONS = [
    { value: 'newest', label: 'Newest First' },
    { value: 'value-desc', label: 'Value: High → Low' },
    { value: 'value-asc', label: 'Value: Low → High' },
    { value: 'name', label: 'Name A-Z' },
];

export default function LeadsPage() {
    const activeView = useStore((s) => s.activeView);
    const setActiveView = useStore((s) => s.setActiveView);
    const setAddLeadOpen = useStore((s) => s.setAddLeadOpen);
    const leads = useStore((s) => s.leads);

    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('all');
    const [sortBy, setSortBy] = useState('newest');
    const [showFilters, setShowFilters] = useState(false);

    // Filter and sort leads
    const filteredLeads = useMemo(() => {
        let result = [...leads];

        // Search
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (l) =>
                    l.name.toLowerCase().includes(q) ||
                    l.company.toLowerCase().includes(q) ||
                    l.email.toLowerCase().includes(q)
            );
        }

        // Status filter
        if (statusFilter !== 'all') {
            result = result.filter((l) => l.status === statusFilter);
        }

        // Sort
        switch (sortBy) {
            case 'value-desc':
                result.sort((a, b) => b.value - a.value);
                break;
            case 'value-asc':
                result.sort((a, b) => a.value - b.value);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
            default:
                result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        }

        return result;
    }, [leads, searchQuery, statusFilter, sortBy]);

    const hasActiveFilters = searchQuery || statusFilter !== 'all' || sortBy !== 'newest';

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="font-clash text-3xl font-bold text-[var(--text-primary)]">
                        Leads
                    </h1>
                    <p className="text-sm text-[var(--text-muted)] mt-1">
                        Manage your pipeline and track prospects.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {/* View Toggle */}
                    <div className="flex items-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-1">
                        <button
                            onClick={() => setActiveView('kanban')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === 'kanban'
                                ? 'bg-[var(--accent-mint-dim)] text-[var(--accent-mint)]'
                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            <LayoutGrid size={14} />
                            Board
                        </button>
                        <button
                            onClick={() => setActiveView('table')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === 'table'
                                ? 'bg-[var(--accent-mint-dim)] text-[var(--accent-mint)]'
                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            <List size={14} />
                            Table
                        </button>
                    </div>

                    <Button
                        variant="primary"
                        size="sm"
                        icon={<Plus size={16} />}
                        onClick={() => setAddLeadOpen(true)}
                    >
                        Add Lead
                    </Button>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="mb-6"
            >
                <div className="flex items-center gap-3">
                    {/* Search Input */}
                    <div className="flex-1 relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)]" />
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search leads by name, company, or email..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] transition-all duration-200 focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)] focus:outline-none"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)] hover:text-[var(--text-muted)] cursor-pointer"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    {/* Filter Toggle */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${showFilters || hasActiveFilters
                            ? 'bg-[var(--accent-mint-dim)] border-[var(--accent-mint)] text-[var(--accent-mint)]'
                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                    >
                        <SlidersHorizontal size={14} />
                        Filters
                        {hasActiveFilters && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-mint)]" />
                        )}
                    </button>
                </div>

                {/* Filter Options */}
                <motion.div
                    initial={false}
                    animate={{ height: showFilters ? 'auto' : 0, opacity: showFilters ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                >
                    <div className="flex items-center gap-3 pt-3">
                        {/* Status */}
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'all')}
                            className="px-3 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-mint)] cursor-pointer appearance-none"
                        >
                            {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-3 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-mint)] cursor-pointer appearance-none"
                        >
                            {SORT_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>

                        {/* Result count */}
                        <span className="text-xs text-[var(--text-dim)] ml-auto">
                            {filteredLeads.length} of {leads.length} leads
                        </span>

                        {/* Clear filters */}
                        {hasActiveFilters && (
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setStatusFilter('all');
                                    setSortBy('newest');
                                }}
                                className="text-xs text-[var(--accent-mint)] hover:underline cursor-pointer"
                            >
                                Clear all
                            </button>
                        )}
                    </div>
                </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {activeView === 'kanban' ? (
                    <KanbanBoard filteredLeads={filteredLeads} />
                ) : (
                    <LeadTable filteredLeads={filteredLeads} />
                )}
            </motion.div>

            {/* Add Lead Sheet */}
            <AddLeadSheet />

            {/* Lead Detail Sheet */}
            <LeadDetailSheet />
        </AppLayout>
    );
}
