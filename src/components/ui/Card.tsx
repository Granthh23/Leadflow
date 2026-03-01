'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    onClick?: () => void;
}

export default function Card({ children, className = '', hover = true, onClick }: CardProps) {
    return (
        <motion.div
            whileHover={hover ? { y: -4, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' } : undefined}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClick}
            className={`
        bg-[var(--bg-surface)] border border-[var(--border-subtle)]
        rounded-2xl p-5
        transition-colors duration-200
        ${hover ? 'hover:border-[var(--border-hover)] cursor-pointer' : ''}
        ${className}
      `}
        >
            {children}
        </motion.div>
    );
}
