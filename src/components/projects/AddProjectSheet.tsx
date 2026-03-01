'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/store';
import Button from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { useToastStore } from '@/components/ui/Toast';

const ACCENT_COLORS = [
    '#00F5A0', '#6366F1', '#FFB547', '#EC4899',
    '#14B8A6', '#EF4444', '#06B6D4', '#84CC16',
];

export default function AddProjectSheet() {
    const addProjectOpen = useStore((s) => s.addProjectOpen);
    const setAddProjectOpen = useStore((s) => s.setAddProjectOpen);
    const addProject = useStore((s) => s.addProject);
    const addToast = useToastStore((s) => s.addToast);

    const [name, setName] = useState('');
    const [client, setClient] = useState('');
    const [value, setValue] = useState('');
    const [notes, setNotes] = useState('');
    const [status, setStatus] = useState<'active' | 'paused'>('active');
    const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0]);
    const [tasks, setTasks] = useState<string[]>(['']);

    const addTaskField = () => setTasks([...tasks, '']);
    const removeTask = (index: number) => setTasks(tasks.filter((_, i) => i !== index));
    const updateTask = (index: number, value: string) =>
        setTasks(tasks.map((t, i) => (i === index ? value : t)));

    const resetForm = () => {
        setName(''); setClient(''); setValue('');
        setNotes(''); setStatus('active');
        setAccentColor(ACCENT_COLORS[0]); setTasks(['']);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !client) return;

        const validTasks = tasks.filter((t) => t.trim() !== '');

        addProject({
            id: `proj-${Date.now()}`,
            name,
            client,
            value: parseInt(value) || 0,
            status,
            progress: 0,
            accentColor,
            tasks: validTasks.map((title, i) => ({
                id: `t-${Date.now()}-${i}`,
                title,
                completed: false,
            })),
            notes,
            createdAt: new Date().toISOString().split('T')[0],
        });

        resetForm();
        setAddProjectOpen(false);
        addToast({ message: `Project "${name}" created successfully!`, type: 'success' });
    };

    return (
        <AnimatePresence>
            {addProjectOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setAddProjectOpen(false)}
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
                                    New Project
                                </h2>
                                <button
                                    onClick={() => setAddProjectOpen(false)}
                                    className="w-8 h-8 rounded-lg bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <Input
                                    label="Project Name"
                                    placeholder="e.g. Brand Identity — Bloom Co"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                                <Input
                                    label="Client"
                                    placeholder="Bloom Co"
                                    value={client}
                                    onChange={(e) => setClient(e.target.value)}
                                    required
                                />
                                <Input
                                    label="Project Value ($)"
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
                                        onChange={(e) => setStatus(e.target.value as 'active' | 'paused')}
                                        className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] transition-all duration-200 focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)] focus:outline-none appearance-none cursor-pointer"
                                    >
                                        <option value="active">Active</option>
                                        <option value="paused">Paused</option>
                                    </select>
                                </div>

                                {/* Accent Color */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                                        Accent Color
                                    </label>
                                    <div className="flex items-center gap-2">
                                        {ACCENT_COLORS.map((color) => (
                                            <button
                                                key={color}
                                                type="button"
                                                onClick={() => setAccentColor(color)}
                                                className="w-7 h-7 rounded-full transition-all duration-200 cursor-pointer"
                                                style={{
                                                    backgroundColor: color,
                                                    boxShadow: accentColor === color
                                                        ? `0 0 0 2px var(--bg-surface), 0 0 0 4px ${color}`
                                                        : 'none',
                                                    transform: accentColor === color ? 'scale(1.15)' : 'scale(1)',
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Tasks */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                                            Tasks
                                        </label>
                                        <button
                                            type="button"
                                            onClick={addTaskField}
                                            className="flex items-center gap-1 text-xs text-[var(--accent-mint)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                                        >
                                            <Plus size={12} />
                                            Add Task
                                        </button>
                                    </div>
                                    <div className="space-y-2">
                                        {tasks.map((task, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="flex items-center gap-2"
                                            >
                                                <div className="w-5 h-5 rounded-md border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-dim)]">
                                                    <span className="text-[10px]">{index + 1}</span>
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder={`Task ${index + 1}...`}
                                                    value={task}
                                                    onChange={(e) => updateTask(index, e.target.value)}
                                                    className="flex-1 px-3 py-2 rounded-lg bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] focus:border-[var(--accent-mint)] focus:outline-none transition-all"
                                                />
                                                {tasks.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeTask(index)}
                                                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-dim)] hover:text-red-400 hover:bg-red-400/10 transition-all cursor-pointer"
                                                    >
                                                        <Trash2 size={13} />
                                                    </button>
                                                )}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <Textarea
                                    label="Notes"
                                    placeholder="Project scope, deadlines, key requirements..."
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={3}
                                />

                                {/* Actions */}
                                <div className="flex items-center gap-3 pt-4">
                                    <Button type="submit" variant="primary" className="flex-1">
                                        Create Project
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => setAddProjectOpen(false)}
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
