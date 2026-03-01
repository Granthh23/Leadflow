'use client';

import { motion } from 'framer-motion';

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
    return (
        <div
            className={`skeleton-shimmer rounded-xl ${className}`}
            style={{ minHeight: '20px' }}
        />
    );
}

export function MetricCardSkeleton() {
    return (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-8 w-8 rounded-lg" />
            </div>
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-3 w-20" />
        </div>
    );
}

export function ChartSkeleton() {
    return (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-3 w-20" />
                </div>
                <div className="text-right">
                    <Skeleton className="h-7 w-24 mb-1" />
                    <Skeleton className="h-3 w-16 ml-auto" />
                </div>
            </div>
            <Skeleton className="h-[220px] w-full rounded-xl" />
        </div>
    );
}

export function KanbanCardSkeleton() {
    return (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4">
            <div className="flex items-start gap-3">
                <Skeleton className="h-7 w-7 rounded-full" />
                <div className="flex-1">
                    <Skeleton className="h-4 w-28 mb-1.5" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </div>
            <div className="flex items-center justify-between mt-3">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-3 w-10" />
            </div>
        </div>
    );
}

export function ProjectCardSkeleton() {
    return (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 relative overflow-hidden">
            <Skeleton className="absolute top-0 left-0 right-0 h-1 rounded-none" />
            <div className="pt-2">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                        <Skeleton className="h-5 w-40 mb-1.5" />
                        <Skeleton className="h-3 w-24" />
                    </div>
                    <Skeleton className="h-5 w-14 rounded-full" />
                </div>
                <Skeleton className="h-6 w-20 mb-4" />
                <div className="mb-3">
                    <div className="flex justify-between mb-1.5">
                        <Skeleton className="h-3 w-16" />
                        <Skeleton className="h-3 w-8" />
                    </div>
                    <Skeleton className="h-1.5 w-full rounded-full" />
                </div>
                <Skeleton className="h-3 w-28" />
            </div>
        </div>
    );
}

export function ActivitySkeleton() {
    return (
        <div className="space-y-0">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start gap-3 py-3">
                    <Skeleton className="w-[15px] h-[15px] rounded-full flex-shrink-0" />
                    <div className="flex-1">
                        <Skeleton className="h-4 w-[80%] mb-1.5" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function TableRowSkeleton() {
    return (
        <div className="flex items-center gap-4 px-5 py-3.5 border-b border-[var(--border-subtle)]">
            <Skeleton className="h-7 w-7 rounded-full" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-20 ml-auto" />
            <Skeleton className="h-5 w-14 rounded-full" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-20" />
        </div>
    );
}

// ─── Loading screen with shimmer for initial page loads ───
export function DashboardSkeleton() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="mb-8">
                <Skeleton className="h-8 w-40 mb-2" />
                <Skeleton className="h-4 w-64" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[...Array(4)].map((_, i) => (
                    <MetricCardSkeleton key={i} />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
                <div className="lg:col-span-3">
                    <ChartSkeleton />
                </div>
                <div className="lg:col-span-2">
                    <ChartSkeleton />
                </div>
            </div>
        </motion.div>
    );
}
