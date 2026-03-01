'use client';

import { motion } from 'framer-motion';
import { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'ghost' | 'amber';
    size?: 'sm' | 'md' | 'lg';
    children: ReactNode;
    icon?: ReactNode;
}

const variants = {
    primary: `
    bg-[var(--accent-mint)] text-[#0D0F14] font-semibold
    hover:shadow-[0_0_24px_rgba(0,245,160,0.3)]
  `,
    ghost: `
    bg-transparent border border-[var(--border-subtle)] text-[var(--text-primary)]
    hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)]
  `,
    amber: `
    bg-[var(--accent-amber)] text-[#0D0F14] font-semibold
    hover:shadow-[0_0_24px_rgba(255,181,71,0.3)]
  `,
};

const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
};

export default function Button({
    variant = 'primary',
    size = 'md',
    children,
    icon,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.1 }}
            className={`
        inline-flex items-center justify-center font-medium
        transition-all duration-200 cursor-pointer
        ${variants[variant]}
        ${sizes[size]}
        ${className}
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
            {...(props as React.ComponentProps<typeof motion.button>)}
        >
            {icon && <span className="flex-shrink-0">{icon}</span>}
            {children}
        </motion.button>
    );
}
