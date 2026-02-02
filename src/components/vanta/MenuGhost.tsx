"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { useState } from "react";

export function MenuGhost() {
    const container = useRef<HTMLDivElement>(null);
    const [config, setConfig] = useState({
        distortion: 0.5,
        speed: 0.2
    });

    // We need a shared config context or just local state that lifts up? 
    // For the Monolith "Isolation Chamber", the page layout splits into Component (Left) and Config (Right).
    // The IsolationChamber renders ANY component. If the component needs to render its OWN configurator,
    // it should probably export it or we handle it via a pattern.
    // Let's assume this component RENDERS the content, and if it's in "Isolation Mode", layout handles the split?
    // BUT IsolationLogic is generic.
    // Solution: The Component renders the "Configurator" as part of itself, but responsive style?
    // OR: We return a fragment with specific slots? 
    // Let's stick to the prompt's layout: "Left Pane: Live component. Right Pane: Configurator."

    // Simplest way: The Specimen View (IsolationChamber) expects the component to fill the space.
    // The component itself can implement the 2-pane layout if it detects it is in "Full Screen" mode?
    // OR better: The component exports a `Config` component? No, dynamic imports hard.

    // Let's build the `MenuGhost` as the FULL view (Preview + Config) since it's only shown in isolation?
    // Wait, the grid shows a "Preview".
    // So we need specific "Preview Mode" vs "Full Mode"?
    // Let's check `activeId`. If we are in `IsolationChamber`, we render full. if in grid... grid uses its own layout.
    // Actually, `IsolationChamber` renders `componentRegistry[activeId]`.
    // So this component `MenuGhost` is ONLY rendered inside the Isolation Chamber.
    // The Grid just shows a title/thumbnail (as implemented in page.tsx).

    // Perfect. So this component IS the Isolation View.

    useGSAP(() => {
        // Animation Logic for Glitch
        // We can animate the turbulence baseFrequency
        gsap.to("feTurbulence", {
            attr: { baseFrequency: `0.02 ${0.1 + config.distortion * 0.4}` },
            duration: 0.2,
            overwrite: true
        });

    }, [config]);

    return (
        <div ref={container} className="flex w-full h-full bg-[#050505]">
            {/* Left Pane: Preview */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden">
                <div className="w-full text-center">
                    <svg className="hidden">
                        <defs>
                            <filter id="glitch-filter">
                                <feTurbulence type="fractalNoise" baseFrequency="0.02 0.15" numOctaves="3" result="warp" />
                                <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="30" in="SourceGraphic" in2="warp" />
                            </filter>
                        </defs>
                    </svg>

                    <div className="flex flex-col gap-4">
                        {['SYSTEM', 'SECURITY', 'NETWORK', 'ACCESS'].map((text, i) => (
                            <div key={i} className="relative group cursor-pointer">
                                <h2 className="text-8xl font-black text-[#111] absolute top-0 left-0 w-full select-none">
                                    {text}
                                </h2>
                                <h2
                                    className="text-8xl font-black text-white relative z-10 transition-all duration-100 group-hover:text-vanta-accent"
                                    style={{ filter: "url(#glitch-filter)" }}
                                >
                                    {text}
                                </h2>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator title="Signal_Processing" description="Noise modulation parameters">
                <ParamSlider
                    label="Signal_Noise"
                    val={config.distortion}
                    min={0} max={1} step={0.01}
                    onChange={(v) => setConfig(prev => ({ ...prev, distortion: v }))}
                />
                <ParamSlider
                    label="Refresh_Rate"
                    val={config.speed}
                    min={0.1} max={2} step={0.1}
                    onChange={(v) => setConfig(prev => ({ ...prev, speed: v }))}
                />
            </Configurator>
        </div>
    );
}