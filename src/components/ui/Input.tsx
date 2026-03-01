'use client';

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, className = '', ...props }, ref) => (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`
          w-full px-4 py-2.5 rounded-xl
          bg-[var(--bg-deep)] border border-[var(--border-subtle)]
          text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)]
          transition-all duration-200
          focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)]
          focus:outline-none
          ${className}
        `}
                {...props}
            />
        </div>
    )
);
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, className = '', ...props }, ref) => (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                className={`
          w-full px-4 py-2.5 rounded-xl resize-none
          bg-[var(--bg-deep)] border border-[var(--border-subtle)]
          text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)]
          transition-all duration-200
          focus:border-[var(--accent-mint)] focus:shadow-[0_0_0_3px_var(--accent-mint-dim)]
          focus:outline-none
          ${className}
        `}
                {...props}
            />
        </div>
    )
);
Textarea.displayName = 'Textarea';
