'use client';

import AppLayout from '@/components/layout/AppLayout';
import MetricCards from '@/components/dashboard/MetricCards';
import RevenueChart from '@/components/dashboard/RevenueChart';
import LeadDonut from '@/components/dashboard/LeadDonut';
import ActivityFeed from '@/components/dashboard/ActivityFeed';

export default function DashboardPage() {
    return (
        <AppLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="font-clash text-3xl font-bold text-[var(--text-primary)]">
                    Dashboard
                </h1>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                    Welcome back, Jane. Here&apos;s your pipeline overview.
                </p>
            </div>

            {/* Metric Cards */}
            <div className="mb-6">
                <MetricCards />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
                <div className="lg:col-span-3">
                    <RevenueChart />
                </div>
                <div className="lg:col-span-2">
                    <LeadDonut />
                </div>
            </div>

            {/* Activity Feed */}
            <ActivityFeed />
        </AppLayout>
    );
}
