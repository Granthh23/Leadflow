'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    FolderKanban,
    Settings,
    Sparkles,
} from 'lucide-react';
import { useStore } from '@/store';
import ThemeToggle from '@/components/ui/ThemeToggle';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/leads', label: 'Leads', icon: Users },
    { href: '/projects', label: 'Projects', icon: FolderKanban },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const sidebarOpen = useStore((s) => s.sidebarOpen);
    const setSidebarOpen = useStore((s) => s.setSidebarOpen);

    return (
        <>
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Desktop Sidebar */}
            <aside
                className={`
          fixed left-0 top-0 h-screen z-50
          w-[240px] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)]
          flex-col justify-between py-6 px-4
          hidden md:flex
        `}
            >
                {/* Logo */}
                <div>
                    <Link href="/" className="flex items-center gap-2.5 px-2 mb-10">
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent-mint)] flex items-center justify-center">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M4 4V20H8V14C8 14 10 10 14 10C18 10 20 14 20 14"
                                    stroke="#0D0F14"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <span className="font-clash text-lg font-semibold text-[var(--text-primary)]">
                            LeadFlow
                        </span>
                    </Link>

                    {/* Nav Items */}
                    <nav className="flex flex-col gap-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <Link key={item.href} href={item.href}>
                                    <motion.div
                                        className={`
                      relative flex items-center gap-3 px-3 py-2.5 rounded-lg
                      text-sm font-medium transition-colors duration-150 cursor-pointer
                      ${isActive
                                                ? 'text-[var(--accent-mint)] bg-[var(--accent-mint-dim)]'
                                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                                            }
                    `}
                                        whileHover={{ x: isActive ? 0 : 4 }}
                                        transition={{ duration: 0.15, ease: 'easeOut' }}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="sidebar-active"
                                                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[var(--accent-mint)]"
                                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                        <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
                                        <span>{item.label}</span>
                                    </motion.div>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* User Chip */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-3">
                        <ThemeToggle />
                        <span className="text-xs text-[var(--text-dim)]">Theme</span>
                    </div>
                    <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-[var(--bg-deep)] border border-[var(--border-subtle)]">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center text-white text-xs font-bold">
                            JD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                                Jane Doe
                            </p>
                            <div className="flex items-center gap-1.5">
                                <Sparkles size={10} className="text-[var(--accent-amber)]" />
                                <span className="text-[10px] font-semibold text-[var(--accent-amber)] uppercase tracking-wider">
                                    Pro
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-around py-2 px-4">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-medium
                  ${isActive
                                        ? 'text-[var(--accent-mint)]'
                                        : 'text-[var(--text-muted)]'
                                    }
                `}
                            >
                                <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
                                <span>{item.label}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
