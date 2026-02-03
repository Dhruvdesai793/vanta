"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

interface VantaConfig {
    stagger: number;
    duration: number;
    skew: number;
    physics: number;
}

type ComponentId = string | null;

interface IsolationContextType {
    activeId: ComponentId;
    activeElement: HTMLElement | null;
    config: VantaConfig;
    openIsolation: (id: string, element: HTMLElement) => void;
    closeIsolation: () => void;
    updateConfig: (newConfig: Partial<VantaConfig>) => void;
    exportCurrentCode: (componentName: string, sourceTemplate: string) => string;
}

const IsolationContext = createContext<IsolationContextType | undefined>(undefined);

export function IsolationProvider({ children }: { children: ReactNode }) {
    const [activeId, setActiveId] = useState<ComponentId>(null);
    const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);
    const [config, setConfig] = useState<VantaConfig>({
        stagger: 0.05,
        duration: 0.8,
        skew: 20,
        physics: 0.5
    });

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

    const updateConfig = (newConfig: Partial<VantaConfig>) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
    };

    const exportCurrentCode = (componentName: string, sourceTemplate: string) => {
        // Injects context config values into the component's string template
        const finalCode = sourceTemplate
            .replace(/{{STAGGER}}/g, config.stagger.toFixed(2))
            .replace(/{{DURATION}}/g, config.duration.toFixed(2))
            .replace(/{{SKEW}}/g, config.skew.toString());

        console.log(`%c VANTA/UI %c Exporting: ${componentName}`, "background: #0070F3; color: white", "color: #0070F3");
        return finalCode;
    };

    return (
        <IsolationContext.Provider value={{
            activeId,
            activeElement,
            config,
            openIsolation,
            closeIsolation,
            updateConfig,
            exportCurrentCode
        }}>
            {children}
        </IsolationContext.Provider>
    );
}

export function useIsolation() {
    const context = useContext(IsolationContext);
    if (!context) throw new Error('useIsolation must be used within IsolationProvider');
    return context;
}