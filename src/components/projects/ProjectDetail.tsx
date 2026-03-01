'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, FileText, Clock } from 'lucide-react';
import { useStore } from '@/store';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';

const STATUS_MAP: Record<string, { label: string; variant: 'mint' | 'amber' | 'muted' }> = {
    active: { label: 'Active', variant: 'mint' },
    complete: { label: 'Complete', variant: 'muted' },
    paused: { label: 'Paused', variant: 'amber' },
};

export default function ProjectDetail() {
    const selectedProject = useStore((s) => s.selectedProject);
    const project = useStore((s) => s.projects.find((p) => p.id === s.selectedProject));
    const setSelectedProject = useStore((s) => s.setSelectedProject);
    const toggleTask = useStore((s) => s.toggleTask);
    const updateProjectNotes = useStore((s) => s.updateProjectNotes);
    const [notes, setNotes] = useState('');

    useEffect(() => {
        if (project) setNotes(project.notes);
    }, [project]);

    if (!project) return null;

    const statusInfo = STATUS_MAP[project.status] || STATUS_MAP.active;

    return (
        <AnimatePresence>
            {selectedProject && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-lg bg-[var(--bg-surface)]/90 backdrop-blur-xl border-l border-[var(--border-subtle)] overflow-y-auto"
                    >
                        {/* Accent bar */}
                        <div
                            className="h-1 w-full"
                            style={{ backgroundColor: project.accentColor }}
                        />

                        <div className="p-6">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="font-clash text-xl font-bold text-[var(--text-primary)]">
                                        {project.name}
                                    </h2>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className="text-sm text-[var(--text-muted)]">{project.client}</span>
                                        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="w-8 h-8 rounded-lg bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Value & Progress */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-[var(--bg-deep)] rounded-xl p-4 border border-[var(--border-subtle)]">
                                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">Value</p>
                                    <p className="font-clash text-2xl font-bold text-[var(--accent-amber)]">
                                        ${project.value.toLocaleString()}
                                    </p>
                                </div>
                                <div className="bg-[var(--bg-deep)] rounded-xl p-4 border border-[var(--border-subtle)]">
                                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">Progress</p>
                                    <p className="font-clash text-2xl font-bold text-[var(--text-primary)]">
                                        {project.progress}%
                                    </p>
                                    <div className="h-1.5 bg-[var(--bg-surface)] rounded-full overflow-hidden mt-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${project.progress}%` }}
                                            transition={{ duration: 0.8, ease: 'easeOut' }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: project.accentColor }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Task Checklist */}
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <FileText size={14} /> Tasks
                                </h3>
                                <div className="space-y-1">
                                    {project.tasks.map((task, i) => (
                                        <motion.button
                                            key={task.id}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            onClick={() => toggleTask(project.id, task.id)}
                                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[var(--bg-deep)] transition-colors group cursor-pointer text-left"
                                        >
                                            <div
                                                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${task.completed
                                                        ? 'bg-[var(--accent-mint)] border-[var(--accent-mint)]'
                                                        : 'border-[var(--text-dim)] group-hover:border-[var(--text-muted)]'
                                                    }`}
                                            >
                                                {task.completed && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                    >
                                                        <Check size={12} strokeWidth={3} className="text-[#0D0F14]" />
                                                    </motion.div>
                                                )}
                                            </div>
                                            <span
                                                className={`text-sm transition-all ${task.completed
                                                        ? 'text-[var(--text-dim)] line-through'
                                                        : 'text-[var(--text-primary)]'
                                                    }`}
                                            >
                                                {task.title}
                                            </span>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                                    Notes
                                </h3>
                                <Textarea
                                    value={notes}
                                    onChange={(e) => {
                                        setNotes(e.target.value);
                                        updateProjectNotes(project.id, e.target.value);
                                    }}
                                    rows={4}
                                    placeholder="Project notes..."
                                />
                            </div>

                            {/* Timeline */}
                            <div className="mb-6">
                                <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <Clock size={14} /> Timeline
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="w-2 h-2 rounded-full bg-[var(--accent-mint)]" />
                                        <span className="text-[var(--text-primary)]">Project created</span>
                                        <span className="text-[var(--text-dim)] ml-auto">
                                            {new Date(project.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Convert to Invoice CTA */}
                            <Button variant="ghost" className="w-full mt-2">
                                Convert to Invoice
                            </Button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
