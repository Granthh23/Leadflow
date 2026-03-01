'use client';

import { ReactNode } from 'react';
import ToastContainer from '@/components/ui/Toast';
import CommandPalette from '@/components/ui/CommandPalette';

export default function ClientProviders({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <ToastContainer />
            <CommandPalette />
        </>
    );
}
