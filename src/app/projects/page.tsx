'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectDetail from '@/components/projects/ProjectDetail';
import AddProjectSheet from '@/components/projects/AddProjectSheet';
import Button from '@/components/ui/Button';
import { useStore } from '@/store';

export default function ProjectsPage() {
    const projects = useStore((s) => s.projects);
    const setAddProjectOpen = useStore((s) => s.setAddProjectOpen);

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-clash text-3xl font-bold text-[var(--text-primary)]">
                        Projects
                    </h1>
                    <p className="text-sm text-[var(--text-muted)] mt-1">
                        Track deliverables and keep clients happy.
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setAddProjectOpen(true)}
                >
                    <Plus size={16} />
                    New Project
                </Button>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {projects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.4,
                            delay: i * 0.1,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                    >
                        <ProjectCard projectId={project.id} />
                    </motion.div>
                ))}
            </div>

            {/* Project Detail Panel */}
            <ProjectDetail />

            {/* Add Project Sheet */}
            <AddProjectSheet />
        </AppLayout>
    );
}
