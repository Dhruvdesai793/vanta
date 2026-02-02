"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { Box } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuOrtho() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        rotateX: 10,
        rotateY: -15,
        depth: 50
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    useGSAP(() => {
        gsap.set(".page-content", { transformOrigin: "center center", transformStyle: "preserve-3d" });
        gsap.set(".menu-layer", { visibility: "hidden" });
    });

    const toggleMenu = contextSafe(() => {
        if (!isOpen) { // Open
            setIsOpen(true);
            playBlip();
            const tl = gsap.timeline();

            // Activate Menu Layer
            tl.set(".menu-layer", { visibility: "visible" });

            // Push Page Back
            tl.to(".page-content", {
                scale: 0.8,
                rotateY: config.rotateY,
                xPercent: 50,
                duration: 0.8,
                ease: "power3.inOut"
            });

            // Reveal Menu Items
            tl.fromTo(".ortho-item", {
                x: -50, opacity: 0
            }, {
                x: 0, opacity: 1, duration: 0.5, stagger: 0.1
            }, "-=0.5");

        } else { // Close
            playThud();
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });

            // Pull Page Back
            tl.to(".page-content", {
                scale: 1,
                rotateY: 0,
                xPercent: 0,
                duration: 0.8,
                ease: "power3.inOut"
            });

            // Hide Menu Layer
            tl.set(".menu-layer", { visibility: "hidden" });
        }
    });

    // Ortho Item Hover Effect
    useGSAP(() => {
        if (!isOpen) return;

        const items = gsap.utils.toArray<HTMLElement>(".ortho-item");
        items.forEach((item) => {
            const text = item.querySelector("span");
            item.addEventListener("mouseenter", () => {
                gsap.to(text, { x: 20, color: "white", duration: 0.3 });
            });
            item.addEventListener("mouseleave", () => {
                gsap.to(text, { x: 0, color: "#666", duration: 0.3 });
            });
        });
    }, [isOpen]);

    const generateSourceCode = () => {
        return `
// Ortho Perspective Logic
import gsap from "gsap";

const tl = gsap.timeline();

// Transform Content
tl.to("#page-wrap", {
  scale: 0.8,
  rotateY: ${config.rotateY},
  xPercent: 50,
  duration: 0.8,
  ease: "power3.inOut"
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#111]">
            {/* Left Pane: Preview Container */}
            <div className="flex-1 relative overflow-hidden bg-black perspective-[2000px]">

                {/* 1. The Hidden Menu Layer (Behind) */}
                <div className="menu-layer absolute inset-0 z-0 flex items-center pl-20 bg-[#050505]">
                    <div className="flex flex-col gap-4">
                        {['Projects', 'Agency', 'Studio', 'Contact'].map((item, i) => (
                            <div key={i} className="ortho-item cursor-pointer">
                                <span className="text-6xl md:text-8xl font-bold text-[#666] tracking-tighter uppercase block transition-colors">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. The "Page" Content (Front) */}
                <div
                    onClick={() => isOpen && toggleMenu()} // Click page to close
                    className={`page-content absolute inset-0 z-10 bg-[#e0e0e0] flex items-center justify-center transition-shadow shadow-2xl ${isOpen ? 'cursor-pointer hover:opacity-90' : ''}`}
                >
                    {/* Trigger Cube */}
                    {!isOpen && (
                        <button
                            onClick={(e) => { e.stopPropagation(); toggleMenu(); }}
                            className="group absolute top-10 right-10 w-16 h-16 pointer-events-auto"
                        >
                            <div className="w-full h-full border-2 border-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                                <Box className="w-6 h-6 text-black" />
                            </div>
                            <div className="absolute top-full right-0 mt-2 text-[10px] font-mono text-black opacity-0 group-hover:opacity-100 transition-opacity">
                                OPEN_NAV
                            </div>
                        </button>
                    )}

                    {/* Mock Page Content */}
                    <div className="flex flex-col items-center gap-8 opacity-20 pointer-events-none">
                        <div className="w-64 h-64 bg-black" />
                        <div className="w-96 h-4 bg-black" />
                        <div className="w-80 h-4 bg-black" />
                        <div className="w-96 h-4 bg-black" />
                    </div>
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator
                title="Perspective_warp"
                description="3D Transform Matrices"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Rotation_Y"
                    val={config.rotateY}
                    min={-45} max={-5} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, rotateY: v }))}
                />
            </Configurator>
        </div>
    );
}
