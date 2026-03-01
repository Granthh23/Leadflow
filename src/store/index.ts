import { create } from 'zustand';
import {
    Lead,
    LeadStatus,
    Project,
    ProjectTask,
    Activity,
    DashboardMetrics,
    DEMO_LEADS,
    DEMO_PROJECTS,
    DEMO_ACTIVITIES,
    DEMO_METRICS,
} from '@/lib/data';

interface AppState {
    // Data
    leads: Lead[];
    projects: Project[];
    activities: Activity[];
    metrics: DashboardMetrics;

    // UI state
    sidebarOpen: boolean;
    addProjectOpen: boolean;
    activeView: 'kanban' | 'table';
    selectedProject: string | null;
    selectedLead: string | null;
    addLeadOpen: boolean;
    theme: 'dark' | 'light';

    // Actions
    setSidebarOpen: (open: boolean) => void;
    setActiveView: (view: 'kanban' | 'table') => void;
    setAddProjectOpen: (open: boolean) => void;
    setSelectedProject: (id: string | null) => void;
    setSelectedLead: (id: string | null) => void;
    setAddLeadOpen: (open: boolean) => void;
    toggleTheme: () => void;

    // Lead actions
    addLead: (lead: Lead) => void;
    updateLead: (id: string, updates: Partial<Lead>) => void;
    moveLead: (id: string, status: LeadStatus) => void;

    // Project actions
    addProject: (project: Project) => void;
    toggleTask: (projectId: string, taskId: string) => void;
    updateProjectNotes: (id: string, notes: string) => void;
}

export const useStore = create<AppState>((set) => ({
    // Initialize with demo data
    leads: DEMO_LEADS,
    projects: DEMO_PROJECTS,
    activities: DEMO_ACTIVITIES,
    metrics: DEMO_METRICS,

    // UI defaults
    sidebarOpen: true,
    addProjectOpen: false,
    activeView: 'kanban',
    selectedProject: null,
    selectedLead: null,
    addLeadOpen: false,
    theme: 'dark',

    // UI actions
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    setActiveView: (view) => set({ activeView: view }),
    setAddProjectOpen: (open) => set({ addProjectOpen: open }),
    setSelectedProject: (id) => set({ selectedProject: id }),
    setSelectedLead: (id) => set({ selectedLead: id }),
    setAddLeadOpen: (open) => set({ addLeadOpen: open }),
    toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

    // Lead actions
    addLead: (lead) =>
        set((state) => ({
            leads: [lead, ...state.leads],
            activities: [
                {
                    id: `a-${Date.now()}`,
                    action: `New lead added: ${lead.name} from ${lead.company}`,
                    timestamp: 'Just now',
                    type: 'lead' as const,
                },
                ...state.activities,
            ],
        })),

    updateLead: (id, updates) =>
        set((state) => ({
            leads: state.leads.map((l) => (l.id === id ? { ...l, ...updates } : l)),
        })),

    moveLead: (id, status) =>
        set((state) => ({
            leads: state.leads.map((l) => (l.id === id ? { ...l, status } : l)),
            activities: [
                {
                    id: `a-${Date.now()}`,
                    action: `Lead moved to ${status}: ${state.leads.find((l) => l.id === id)?.name}`,
                    timestamp: 'Just now',
                    type: 'lead' as const,
                },
                ...state.activities,
            ],
        })),

    // Project actions
    addProject: (project) =>
        set((state) => ({
            projects: [project, ...state.projects],
            activities: [
                {
                    id: `a-${Date.now()}`,
                    action: `New project created: ${project.name} for ${project.client}`,
                    timestamp: 'Just now',
                    type: 'project' as const,
                },
                ...state.activities,
            ],
        })),

    toggleTask: (projectId, taskId) =>
        set((state) => ({
            projects: state.projects.map((p) => {
                if (p.id !== projectId) return p;
                const tasks = p.tasks.map((t) =>
                    t.id === taskId ? { ...t, completed: !t.completed } : t
                );
                const progress = Math.round(
                    (tasks.filter((t) => t.completed).length / tasks.length) * 100
                );
                return { ...p, tasks, progress };
            }),
        })),

    updateProjectNotes: (id, notes) =>
        set((state) => ({
            projects: state.projects.map((p) =>
                p.id === id ? { ...p, notes } : p
            ),
        })),
}));
