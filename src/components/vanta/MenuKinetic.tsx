"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Menu as MenuIcon } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuKinetic() {
    const scope = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        stagger: 0.05,
        duration: 0.8,
        skew: 20,
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    // Open Animation
    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();
        const tl = gsap.timeline();

        // Background Swipe
        tl.to(".overlay-bg", {
            yPercent: 0,
            duration: 0.6,
            ease: "power4.inOut"
        });

        // Link Reveal
        tl.fromTo(".nav-link", {
            yPercent: 200,
            skewY: config.skew
        }, {
            yPercent: 0,
            skewY: 0,
            duration: config.duration,
            stagger: config.stagger,
            ease: "expo.out"
        }, "-=0.2");
    });

    // Close Animation
    const closeMenu = contextSafe(() => {
        playThud();
        const tl = gsap.timeline({
            onComplete: () => setIsOpen(false)
        });

        // Links Out
        tl.to(".nav-link", {
            yPercent: -200,
            skewY: -config.skew,
            duration: 0.5,
            stagger: { each: 0.03, from: "end" },
            ease: "power2.in"
        });

        // BG Out
        tl.to(".overlay-bg", {
            yPercent: -100,
            duration: 0.5,
            ease: "power3.inOut"
        }, "-=0.2");

        // Reset BG position for next time (handled by fromTo logic or layout reset?)
        // Better to reset instantly after hidden
        tl.set(".overlay-bg", { yPercent: 100 });
    });

    // Dynamic Code Generator
    const generateSourceCode = () => {
        return `
// Kinetic Navbar Implementation
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const tl = gsap.timeline();

// Background Entrance
tl.to(".overlay-bg", {
  yPercent: 0,
  duration: 0.6,
  ease: "power4.inOut"
});

// Links Stagger Entrance
tl.fromTo(".nav-link", {
  yPercent: 200,
  skewY: ${config.skew}
}, {
  yPercent: 0,
  skewY: 0,
  duration: ${config.duration},
  stagger: ${config.stagger},
  ease: "expo.out"
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505] text-white">
            {/* Left Pane: Preview / Site Mockup */}
            <div className="flex-1 relative overflow-hidden bg-[#e0e0e0] text-black border-r border-[#1a1a1a]">
                {/* Trigger Button (Fixed relative to this container) */}
                <button
                    onClick={() => !isOpen && openMenu()}
                    className="absolute top-10 right-10 z-50 mix-blend-difference text-white uppercase font-bold tracking-widest text-xs flex items-center gap-2 hover:opacity-50 transition-opacity"
                >
                    {isOpen ? <X onClick={(e) => { e.stopPropagation(); closeMenu(); }} /> : "MENU"}
                </button>

                {/* Dummy Content */}
                <div className="p-20 opacity-20 pointer-events-none">
                    <h1 className="text-9xl font-black">CONTENT</h1>
                    <p className="text-2xl mt-8 max-w-lg">The nav overlay will cover this content when triggered.</p>
                </div>

                {/* The Full Overlay */}
                <div ref={overlayRef} className="absolute inset-0 z-40 pointer-events-none">
                    {/* Background Layer */}
                    <div className="overlay-bg absolute inset-0 bg-[#000000] translate-y-full" />

                    {/* Links Container */}
                    {/* Only visible when open to prevent interaction issues, or controlled by z-index/pointer-events */}
                    {/* Using opacity/visibility toggles in GSAP is cleaner, but yPercent off-screen works too */}

                    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-auto ${isOpen ? 'visible' : 'invisible'}`}>
                        {["PROJECTS", "AGENCY", "CAREERS", "CONTACT"].map((menu, i) => (
                            <div key={i} className="overflow-hidden relative">
                                <a href="#" className="nav-link block text-7xl md:text-9xl font-black text-white hover:text-vanta-accent transition-colors leading-[0.9]">
                                    {menu}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator
                title="Kinetic_Engine"
                description="Velocity and Shear Control"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Stagger_Delay"
                    val={config.stagger}
                    step={0.01} min={0} max={0.2}
                    onChange={(v) => setConfig(prev => ({ ...prev, stagger: v }))}
                />
                <ParamSlider
                    label="Entrance_Duration"
                    val={config.duration}
                    step={0.1} min={0.3} max={2.0}
                    onChange={(v) => setConfig(prev => ({ ...prev, duration: v }))}
                />
                <ParamSlider
                    label="Shear_Angle"
                    val={config.skew}
                    step={1} min={0} max={45}
                    onChange={(v) => setConfig(prev => ({ ...prev, skew: v }))}
                />
            </Configurator>
        </div>
    );
}