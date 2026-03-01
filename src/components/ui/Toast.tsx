'use client';

import { create } from 'zustand';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useEffect } from 'react';

// ─── Toast Store ───
interface Toast {
    id: string;
    message: string;
    type: 'success' | 'warning' | 'info';
    duration?: number;
}

interface ToastState {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
}

export const useToastStore = create<ToastState>((set) => ({
    toasts: [],
    addToast: (toast) =>
        set((state) => ({
            toasts: [
                ...state.toasts,
                { ...toast, id: `toast-${Date.now()}-${Math.random()}` },
            ],
        })),
    removeToast: (id) =>
        set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id),
        })),
}));

// ─── Toast Icons ───
const icons = {
    success: <CheckCircle size={16} className="text-[var(--accent-mint)]" />,
    warning: <AlertTriangle size={16} className="text-[var(--accent-amber)]" />,
    info: <Info size={16} className="text-[var(--text-muted)]" />,
};

const borderColors = {
    success: 'border-l-[var(--accent-mint)]',
    warning: 'border-l-[var(--accent-amber)]',
    info: 'border-l-[var(--text-muted)]',
};

// ─── Single Toast ───
function ToastItem({ toast }: { toast: Toast }) {
    const removeToast = useToastStore((s) => s.removeToast);
    const duration = toast.duration || 4000;

    useEffect(() => {
        const timer = setTimeout(() => removeToast(toast.id), duration);
        return () => clearTimeout(timer);
    }, [toast.id, duration, removeToast]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`
        relative flex items-start gap-3 px-4 py-3 rounded-xl
        bg-[var(--bg-surface)] border border-[var(--border-subtle)]
        border-l-[3px] ${borderColors[toast.type]}
        shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl
        min-w-[280px] max-w-[380px] overflow-hidden
      `}
        >
            <span className="mt-0.5 flex-shrink-0">{icons[toast.type]}</span>
            <p className="text-sm text-[var(--text-primary)] flex-1 leading-snug">
                {toast.message}
            </p>
            <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 text-[var(--text-dim)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
            >
                <X size={14} />
            </button>

            {/* Progress bar */}
            <motion.div
                className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent-mint)]"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
                style={{ opacity: 0.5 }}
            />
        </motion.div>
    );
}

// ─── Toast Container ───
export default function ToastContainer() {
    const toasts = useToastStore((s) => s.toasts);

    return (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2.5">
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} />
                ))}
            </AnimatePresence>
        </div>
    );
}
