"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, QrCode } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuGhost() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        distortion: 0.5,
        speed: 0.2
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    useGSAP(() => {
        // Animation Logic for Glitch
        gsap.to("feTurbulence", {
            attr: { baseFrequency: `0.02 ${0.1 + config.distortion * 0.4}` },
            duration: 0.2,
            overwrite: true
        });

    }, [config]);

    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();
        // Pure CSS/SVG glitch overlay activation could be state-based or GSAP
        // Let's animate the noise opacity
        gsap.fromTo(".noise-overlay", { opacity: 0 }, {
            opacity: 0.15, duration: 0.1, repeat: 3, yoyo: true, onComplete: () => {
                gsap.set(".noise-overlay", { opacity: 0.05 });
            }
        });

        gsap.fromTo(".glitch-text",
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.1, stagger: 0.05, ease: "steps(2)" }
        );
    });

    const closeMenu = contextSafe(() => {
        setIsOpen(false);
        playThud();
    });

    const generateSourceCode = () => {
        return `
// Glitch Mask Implementation
import gsap from "gsap";

// Update displacement map frequency
gsap.to("feTurbulence", {
  attr: { baseFrequency: "0.02 ${0.1 + config.distortion * 0.4}" },
  duration: 0.2
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            {/* Left Pane: Preview */}
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">

                {/* Static Background Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Trigger */}
                <button
                    onClick={() => !isOpen && openMenu()}
                    className="absolute top-10 right-10 w-12 h-12 border border-[#333] flex items-center justify-center text-[#666] hover:bg-white hover:text-black transition-colors z-50 bg-black"
                >
                    {isOpen ? <X onClick={(e) => { e.stopPropagation(); closeMenu(); }} /> : <QrCode />}
                </button>

                {/* Mock Content */}
                <div className="text-[#333] font-mono text-sm absolute bottom-10 left-10">
                    ID: 884-291-AX
                </div>

                {/* Overlay Area */}
                <div className={`absolute inset-0 z-40 bg-black/90 backdrop-blur-sm flex items-center justify-center ${isOpen ? 'visible' : 'invisible'}`}>

                    {/* SVG Filters */}
                    <svg className="hidden">
                        <defs>
                            <filter id="glitch-filter">
                                <feTurbulence type="fractalNoise" baseFrequency="0.02 0.15" numOctaves="3" result="warp" />
                                <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="30" in="SourceGraphic" in2="warp" />
                            </filter>
                        </defs>
                    </svg>

                    {/* Noise Overlay */}
                    <div className="noise-overlay absolute inset-0 bg-white opacity-0 pointer-events-none mix-blend-overlay" />

                    <div className="flex flex-col gap-2">
                        {['SYSTEM', 'SECURITY', 'NETWORK', 'ACCESS'].map((text, i) => (
                            <div key={i} className="relative group cursor-pointer glitch-text">
                                <h2 className="text-7xl md:text-9xl font-black text-[#111] absolute top-0 left-0 w-full select-none">
                                    {text}
                                </h2>
                                <h2
                                    className="text-7xl md:text-9xl font-black text-white relative z-10 transition-all duration-100 group-hover:text-vanta-accent"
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
            <Configurator
                title="Signal_Processing"
                description="Noise modulation parameters"
                onExport={generateSourceCode}
            >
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