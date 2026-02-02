"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

// Define the shape of our global modulation parameters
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
    exportCurrentCode: (componentName: string, sourceTemplate: string) => void;
}

const IsolationContext = createContext<IsolationContextType | undefined>(undefined);

export function IsolationProvider({ children }: { children: ReactNode }) {
    const [activeId, setActiveId] = useState<ComponentId>(null);
    const [activeElement, setActiveElement] = useState<HTMLElement | null>(null);

    // Global state for specimen modulation
    const [config, setConfig] = useState<VantaConfig>({
        stagger: 0.03,
        duration: 0.8,
        skew: 10,
        physics: 0.5
    });

    const { playBlip, playThud } = useAudioFeedback();

    const openIsolation = (id: string, element: HTMLElement) => {
        setActiveId(id);
        setActiveElement(element);
        playBlip(); // Audio feedback on entry
    };

    const closeIsolation = () => {
        setActiveId(null);
        setActiveElement(null);
        playThud(); // Audio feedback on exit
    };

    const updateConfig = (newConfig: Partial<VantaConfig>) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
    };

    /**
     * Fixes the "Export Code" functionality by injecting 
     * current slider values into the component source
     */
    const exportCurrentCode = (componentName: string, sourceTemplate: string) => {
        // Replace template placeholders with real-time config values
        let finalCode = sourceTemplate
            .replace(/{{STAGGER}}/g, config.stagger.toString())
            .replace(/{{DURATION}}/g, config.duration.toString())
            .replace(/{{SKEW}}/g, config.skew.toString());

        navigator.clipboard.writeText(finalCode);

        // Sexy console feedback and alert
        console.log(`%c VANTA/UI %c Exported: ${componentName}`, "background: #0070F3; color: white", "color: #0070F3");
        alert("// SOURCE_DATA_COPIED_TO_CLIPBOARD");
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
    if (context === undefined) {
        throw new Error('useIsolation must be used within a IsolationProvider');
    }
    return context;
}