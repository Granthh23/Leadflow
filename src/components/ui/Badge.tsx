interface BadgeProps {
    variant?: 'mint' | 'amber' | 'muted' | 'rose';
    children: React.ReactNode;
    className?: string;
}

const variantStyles = {
    mint: 'bg-[var(--accent-mint-dim)] text-[var(--accent-mint)]',
    amber: 'bg-[var(--accent-amber-dim)] text-[var(--accent-amber)]',
    muted: 'bg-[rgba(107,114,128,0.15)] text-[var(--text-muted)]',
    rose: 'bg-[rgba(244,63,94,0.15)] text-[#F43F5E]',
};

export default function Badge({ variant = 'mint', children, className = '' }: BadgeProps) {
    return (
        <span
            className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full
        text-xs font-semibold
        ${variantStyles[variant]}
        ${className}
      `}
        >
            {children}
        </span>
    );
}
