'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
    Search,
    LayoutDashboard,
    Users,
    FolderKanban,
    Settings,
    ArrowRight,
    Command,
    FolderPlus,
    Moon,
} from 'lucide-react';
import { useStore } from '@/store';

interface CommandItem {
    id: string;
    label: string;
    sublabel?: string;
    icon: React.ReactNode;
    action: () => void;
    category: string;
}

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();
    const leads = useStore((s) => s.leads);
    const setAddLeadOpen = useStore((s) => s.setAddLeadOpen);
    const setAddProjectOpen = useStore((s) => s.setAddProjectOpen);
    const toggleTheme = useStore((s) => s.toggleTheme);

    // Register keyboard shortcut
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
            if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Focus input when opened
    useEffect(() => {
        if (open) {
            setQuery('');
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [open]);

    const navigate = useCallback(
        (path: string) => {
            router.push(path);
            setOpen(false);
        },
        [router]
    );

    // Build command items
    const commands: CommandItem[] = [
        // Navigation
        {
            id: 'nav-dashboard',
            label: 'Go to Dashboard',
            icon: <LayoutDashboard size={16} />,
            action: () => navigate('/dashboard'),
            category: 'Navigation',
        },
        {
            id: 'nav-leads',
            label: 'Go to Leads',
            icon: <Users size={16} />,
            action: () => navigate('/leads'),
            category: 'Navigation',
        },
        {
            id: 'nav-projects',
            label: 'Go to Projects',
            icon: <FolderKanban size={16} />,
            action: () => navigate('/projects'),
            category: 'Navigation',
        },
        {
            id: 'nav-settings',
            label: 'Go to Settings',
            icon: <Settings size={16} />,
            action: () => navigate('/settings'),
            category: 'Navigation',
        },
        // Actions
        {
            id: 'action-add-lead',
            label: 'Add New Lead',
            sublabel: 'Create a new lead entry',
            icon: <Users size={16} />,
            action: () => {
                navigate('/leads');
                setTimeout(() => setAddLeadOpen(true), 300);
            },
            category: 'Actions',
        },
        {
            id: 'action-add-project',
            label: 'Add New Project',
            sublabel: 'Create a new project entry',
            icon: <FolderPlus size={16} />,
            action: () => {
                navigate('/projects');
                setTimeout(() => setAddProjectOpen(true), 300);
            },
            category: 'Actions',
        },
        {
            id: 'action-toggle-theme',
            label: 'Toggle Theme',
            sublabel: 'Switch between light and dark mode',
            icon: <Moon size={16} />,
            action: () => {
                toggleTheme();
                setOpen(false);
            },
            category: 'Actions',
        },
        ...leads.map((lead) => ({
            id: `lead-${lead.id}`,
            label: lead.name,
            sublabel: `${lead.company} · $${lead.value.toLocaleString()}`,
            icon: <ArrowRight size={16} />,
            action: () => navigate('/leads'),
            category: 'Leads',
        })),
    ];

    // Filter by query
    const filtered = query
        ? commands.filter(
            (cmd) =>
                cmd.label.toLowerCase().includes(query.toLowerCase()) ||
                cmd.sublabel?.toLowerCase().includes(query.toLowerCase())
        )
        : commands.filter((cmd) => cmd.category !== 'Leads'); // Hide individual leads when no query

    // Group by category
    const grouped = filtered.reduce(
        (acc, cmd) => {
            if (!acc[cmd.category]) acc[cmd.category] = [];
            acc[cmd.category].push(cmd);
            return acc;
        },
        {} as Record<string, CommandItem[]>
    );

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filtered[selectedIndex]) {
                filtered[selectedIndex].action();
                setOpen(false);
            }
        }
    };

    let itemIndex = -1;

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Palette */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -20 }}
                        transition={{ type: 'spring', damping: 30, stiffness: 400 }}
                        className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[90] w-full max-w-lg"
                    >
                        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.5)] overflow-hidden">
                            {/* Search Input */}
                            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
                                <Search size={18} className="text-[var(--text-muted)] flex-shrink-0" />
                                <input
                                    ref={inputRef}
                                    value={query}
                                    onChange={(e) => {
                                        setQuery(e.target.value);
                                        setSelectedIndex(0);
                                    }}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Type a command or search..."
                                    className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none"
                                />
                                <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-[10px] text-[var(--text-dim)] font-mono">
                                    ESC
                                </kbd>
                            </div>

                            {/* Results */}
                            <div className="max-h-[320px] overflow-y-auto py-2">
                                {Object.keys(grouped).length === 0 ? (
                                    <div className="px-4 py-8 text-center">
                                        <p className="text-sm text-[var(--text-muted)]">No results found</p>
                                        <p className="text-xs text-[var(--text-dim)] mt-1">
                                            Try searching for a lead, page, or action
                                        </p>
                                    </div>
                                ) : (
                                    Object.entries(grouped).map(([category, items]) => (
                                        <div key={category}>
                                            <p className="px-4 pt-2 pb-1 text-[10px] font-semibold text-[var(--text-dim)] uppercase tracking-wider">
                                                {category}
                                            </p>
                                            {items.map((item) => {
                                                itemIndex++;
                                                const isSelected = itemIndex === selectedIndex;
                                                const currentIndex = itemIndex;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        onClick={() => {
                                                            item.action();
                                                            setOpen(false);
                                                        }}
                                                        onMouseEnter={() => setSelectedIndex(currentIndex)}
                                                        className={`
                              w-full flex items-center gap-3 px-4 py-2.5 text-left
                              transition-colors cursor-pointer
                              ${isSelected
                                                                ? 'bg-[var(--accent-mint-dim)] text-[var(--accent-mint)]'
                                                                : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                                                            }
                            `}
                                                    >
                                                        <span className={isSelected ? 'text-[var(--accent-mint)]' : 'text-[var(--text-muted)]'}>
                                                            {item.icon}
                                                        </span>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium truncate">{item.label}</p>
                                                            {item.sublabel && (
                                                                <p className="text-[11px] text-[var(--text-dim)] truncate">
                                                                    {item.sublabel}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-deep)]">
                                <div className="flex items-center gap-3 text-[10px] text-[var(--text-dim)]">
                                    <span className="flex items-center gap-1">
                                        <kbd className="px-1 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">↑↓</kbd>
                                        navigate
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <kbd className="px-1 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono">↵</kbd>
                                        select
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-[var(--text-dim)]">
                                    <Command size={10} />
                                    <span>K to toggle</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
