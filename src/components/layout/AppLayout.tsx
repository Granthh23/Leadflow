'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="min-h-screen bg-[var(--bg-deep)]">
            <Sidebar />
            <main className="md:ml-[240px] min-h-screen pb-20 md:pb-0">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="p-6 md:p-8 max-w-[1400px] mx-auto"
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
}
