'use client';

import AppLayout from '@/components/layout/AppLayout';

export default function SettingsPage() {
    return (
        <AppLayout>
            <div className="mb-8">
                <h1 className="font-clash text-3xl font-bold text-[var(--text-primary)]">
                    Settings
                </h1>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                    Manage your account and preferences.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Profile Section */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6">
                    <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
                        Profile
                    </h2>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center text-white text-lg font-bold">
                            JD
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)]">Jane Doe</p>
                            <p className="text-xs text-[var(--text-muted)]">jane@freelance.io</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                            <span className="text-sm text-[var(--text-muted)]">Plan</span>
                            <span className="text-sm font-medium text-[var(--accent-amber)]">Pro</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)]">
                            <span className="text-sm text-[var(--text-muted)]">Member since</span>
                            <span className="text-sm text-[var(--text-primary)]">Jan 2026</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-[var(--text-muted)]">Timezone</span>
                            <span className="text-sm text-[var(--text-primary)]">UTC +5:30</span>
                        </div>
                    </div>
                </div>

                {/* Preferences Section */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6">
                    <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
                        Preferences
                    </h2>
                    <div className="space-y-4">
                        {[
                            { label: 'Email notifications', enabled: true },
                            { label: 'Weekly digest', enabled: true },
                            { label: 'Sound effects', enabled: false },
                            { label: 'Desktop notifications', enabled: false },
                        ].map((pref) => (
                            <div key={pref.label} className="flex items-center justify-between">
                                <span className="text-sm text-[var(--text-primary)]">{pref.label}</span>
                                <div
                                    className={`w-10 h-[22px] rounded-full flex items-center px-0.5 transition-colors cursor-pointer ${pref.enabled ? 'bg-[var(--accent-mint)]' : 'bg-[var(--text-dim)]'
                                        }`}
                                >
                                    <div
                                        className={`w-[18px] h-[18px] rounded-full bg-white transition-transform shadow-sm ${pref.enabled ? 'translate-x-[18px]' : 'translate-x-0'
                                            }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
