'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useStore } from '@/store';
import { useEffect } from 'react';

export default function ThemeToggle() {
    const theme = useStore((s) => s.theme);
    const toggleTheme = useStore((s) => s.toggleTheme);

    // Apply data-theme attribute to html element
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const isDark = theme === 'dark';

    return (
        <button
            onClick={toggleTheme}
            className="relative w-9 h-9 rounded-xl bg-[var(--bg-deep)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer overflow-hidden"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: isDark ? 0 : 180,
                    scale: [1, 0.8, 1],
                }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                {isDark ? <Moon size={16} /> : <Sun size={16} />}
            </motion.div>
        </button>
    );
}
