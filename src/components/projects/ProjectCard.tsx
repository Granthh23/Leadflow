'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

const STATUS_MAP: Record<string, { label: string; variant: 'mint' | 'amber' | 'muted' }> = {
    active: { label: 'Active', variant: 'mint' },
    complete: { label: 'Complete', variant: 'muted' },
    paused: { label: 'Paused', variant: 'amber' },
};

export default function ProjectCard({ projectId }: { projectId: string }) {
    const project = useStore((s) => s.projects.find((p) => p.id === projectId));
    const setSelectedProject = useStore((s) => s.setSelectedProject);

    if (!project) return null;

    const completedTasks = project.tasks.filter((t) => t.completed).length;
    const statusInfo = STATUS_MAP[project.status] || STATUS_MAP.active;

    return (
        <Card
            className="relative overflow-hidden"
            onClick={() => setSelectedProject(project.id)}
        >
            {/* Color accent bar */}
            <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ backgroundColor: project.accentColor }}
            />

            <div className="pt-2">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-clash text-base font-semibold text-[var(--text-primary)] truncate">
                            {project.name}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">{project.client}</p>
                    </div>
                    <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                </div>

                <p className="font-clash text-lg font-bold text-[var(--accent-amber)] mb-4">
                    ${project.value.toLocaleString()}
                </p>

                {/* Progress bar */}
                <div className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                            Progress
                        </span>
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                            {project.progress}%
                        </span>
                    </div>
                    <div className="h-1.5 bg-[var(--bg-deep)] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: project.accentColor }}
                        />
                    </div>
                </div>

                <p className="text-xs text-[var(--text-dim)]">
                    {completedTasks} of {project.tasks.length} tasks done
                </p>
            </div>
        </Card>
    );
}
