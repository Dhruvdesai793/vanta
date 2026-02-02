"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type ComponentId = string | null;

interface IsolationContextType {
    activeId: ComponentId;
    openIsolation: (id: string, element: HTMLElement) => void;
    closeIsolation: () => void;
    activeElement: HTMLElement | null; // The DOM element to "Flip" from
}

const IsolationContext = createContext<IsolationContextType | undefined>(undefined);

import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function IsolationProvider({ children }: { children: ReactNode }) {
    const [activeId, setActiveId] = useState<ComponentId>(null);
    const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);
    const { playBlip, playThud } = useAudioFeedback();

    const openIsolation = (id: string, element: HTMLElement) => {
        setActiveId(id);
        setActiveElement(element);
        playBlip();
    };

    const closeIsolation = () => {
        setActiveId(null);
        setActiveElement(null);
        playThud();
    };

    return (
        <IsolationContext.Provider value={{ activeId, activeElement, openIsolation, closeIsolation }}>
            {children}
        </IsolationContext.Provider>
    );
}

export function useIsolation() {
    const context = useContext(IsolationContext);
    if (context === undefined) {
        throw new Error('useIsolation must be used within a IsolationProvider');
    }
    return context;
}
