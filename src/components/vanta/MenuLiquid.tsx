"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";
import { X } from "lucide-react";

export function MenuLiquid() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        stickiness: 10,
        distance: 120
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    useGSAP(() => {
        // Init Goo Filter
        gsap.set("#goo feGaussianBlur", { attr: { stdDeviation: config.stickiness } });
    }, [config]);

    const toggleMenu = contextSafe(() => {
        if (!isOpen) { // Open
            setIsOpen(true);
            playBlip();

            const tl = gsap.timeline();

            // Expand Blob
            tl.to("#main-blob", {
                attr: { r: 1000 }, // Fill screen logic (approx)
                duration: 1,
                ease: "power3.inOut"
            });

            // Reveal Items (Orbit)
            const items = gsap.utils.toArray<SVGElement>(".menu-item-blob");
            const angleStep = (Math.PI * 2) / items.length;

            items.forEach((item, i) => {
                const angle = i * angleStep;
                const tx = Math.cos(angle) * config.distance;
                const ty = Math.sin(angle) * config.distance;

                tl.fromTo(item, {
                    attr: { cx: 400, cy: 300, r: 0 },
                    opacity: 0
                }, {
                    attr: { cx: 400 + tx, cy: 300 + ty, r: 40 }, // Fixed center for demo
                    opacity: 1,
                    duration: 0.6,
                    ease: "back.out(1.7)"
                }, "-=0.8");
            });

            // Text Reveal
            tl.to(".menu-text", { opacity: 1, duration: 0.3 }, "-=0.2");

        } else { // Close
            playThud();
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });

            // Hide Text
            tl.to(".menu-text", { opacity: 0, duration: 0.2 });

            // Collapse Items
            tl.to(".menu-item-blob", {
                attr: { cx: 400, cy: 300, r: 0 },
                opacity: 0,
                duration: 0.5,
                ease: "power3.in"
            });

            // Shrink Blob
            tl.to("#main-blob", {
                attr: { r: 50 },
                duration: 0.8,
                ease: "power3.inOut"
            }, "-=0.3");
        }
    });

    const generateSourceCode = () => {
        return `
// Liquid Goo Logic
import gsap from "gsap";

const tl = gsap.timeline();
// Expand Main Blob
tl.to("#main-blob", { attr: { r: 1000 }, duration: 1 });

// Orbit Items
items.forEach((item, i) => {
   const angle = i * ((Math.PI * 2) / items.length);
   tl.to(item, {
       x: Math.cos(angle) * ${config.distance},
       y: Math.sin(angle) * ${config.distance}
   });
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#000]">
            {/* Left Pane: Preview */}
            <div className="flex-1 relative overflow-hidden bg-[#111] border-r border-[#1a1a1a] flex items-center justify-center">

                {/* Trigger / Container SVG */}
                <div className="relative w-full h-full flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 800 600" style={{ filter: "url(#goo)" }}>
                        <defs>
                            <filter id="goo">
                                <feGaussianBlur in="SourceGraphic" stdDeviation={config.stickiness} result="blur" />
                                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                            </filter>
                        </defs>

                        {/* Main Trigger Blob */}
                        <circle
                            id="main-blob"
                            cx="400" cy="300" r="50"
                            fill="#0070F3"
                            className="cursor-pointer hover:fill-opacity-80 transition-colors"
                            onClick={toggleMenu}
                        />

                        {/* Menu Items */}
                        {isOpen && ['Work', 'Labs', 'Info', 'Chat'].map((_, i) => (
                            <circle key={i} className="menu-item-blob" cx="400" cy="300" r="0" fill="white" />
                        ))}
                    </svg>

                    {/* Overlay Text (Non-gooed) */}
                    {isOpen && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            {['Work', 'Labs', 'Info', 'Chat'].map((text, i) => {
                                // Calculate position same as blobs approximately?
                                // Hard to sync HTML text with SVG responsive coords perfectly without calc.
                                // Simplified: Text centered on blobs? 
                                // For this v2, let's keep it abstract dots OR use SVG Text.
                                return null;
                            })}

                            {/* Central Toggle */}
                            <button
                                onClick={toggleMenu}
                                className="absolute pointer-events-auto text-white font-bold tracking-widest uppercase hover:scale-110 transition-transform"
                            >
                                <X />
                            </button>
                        </div>
                    )}

                    {/* Label for Trigger */}
                    {!isOpen && (
                        <div className="absolute text-center pointer-events-none">
                            <div className="text-[10px] text-white/50 uppercase tracking-widest mt-16 animate-pulse">
                                Click_Core
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator
                title="Fluid_Dynamics"
                description="Viscosity and Orbit"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Viscosity"
                    val={config.stickiness}
                    min={5} max={15} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, stickiness: v }))}
                />
                <ParamSlider
                    label="Orbit_Radius"
                    val={config.distance}
                    min={100} max={250} step={10}
                    onChange={(v) => setConfig(prev => ({ ...prev, distance: v }))}
                />
            </Configurator>
        </div>
    );
}
