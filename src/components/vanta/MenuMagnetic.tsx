"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuMagnetic() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        strength: 0.5,
        damping: 0.2
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    // Floating Dot Trigger Logic (Closed State)
    useGSAP(() => {
        if (isOpen) return;

        const dot = document.querySelector(".trigger-dot");
        const xTo = gsap.quickTo(dot, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(dot, "y", { duration: 0.5, ease: "power3" });

        const move = (e: MouseEvent) => {
            // Calculate position relative to container
            if (!scope.current) return;
            const rect = scope.current.getBoundingClientRect();
            xTo(e.clientX - rect.left - 24); // Center offset
            yTo(e.clientY - rect.top - 24);
        };

        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, [isOpen]); // Re-bind when state changes? Or just pause animation?

    // Open/Close Animation
    const toggleMenu = contextSafe(() => {
        if (!isOpen) { // Open
            setIsOpen(true);
            playBlip();
            const tl = gsap.timeline();

            // Bezier Line Draw
            tl.fromTo("#ribbon-path", {
                attr: { d: "M0,500 Q500,500 1000,500" }, // Flat line
                strokeDasharray: 2000,
                strokeDashoffset: 2000,
                opacity: 1
            }, {
                strokeDashoffset: 0,
                duration: 1,
                ease: "power3.inOut"
            });

            // Links Stagger In
            tl.fromTo(".magnetic-link", {
                scale: 0,
                opacity: 0
            }, {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.05,
                ease: "back.out(1.7)"
            }, "-=0.5");

        } else { // Close
            playThud();
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });

            tl.to(".magnetic-link", {
                scale: 0,
                opacity: 0,
                duration: 0.3,
                stagger: 0.03
            });

            tl.to("#ribbon-path", {
                strokeDashoffset: -2000,
                duration: 0.5,
                ease: "power3.in"
            }, "-=0.2");
        }
    });

    // Snake Logic (Open State)
    useGSAP(() => {
        if (!isOpen) return;

        const path = document.querySelector("#ribbon-path");
        const links = gsap.utils.toArray<HTMLElement>(".magnetic-link");

        const moveSnake = (e: MouseEvent) => {
            // Animate Bezier Curve to follow mouse
            // We need start point (0,500), control point (mouse), end point (1000,500)?
            // Or fully dynamic? Let's anchor it to left/right and bend in middle.
            if (!scope.current) return;
            const rect = scope.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const width = rect.width;
            const height = rect.height;

            // Dynamic Path
            const d = `M0,${height / 2} Q${x},${y} ${width},${height / 2}`;
            gsap.to(path, { attr: { d: d }, duration: 1 - config.damping, ease: "power3.out", overwrite: "auto" });

            // Links follow mouse with lag
            links.forEach((link, i) => {
                gsap.to(link, {
                    x: x - width / 2 + (i * 50 - 100), // Spread around cursor
                    y: y - height / 2,
                    duration: (1 - config.damping) + (i * 0.05), // Lag per item
                    ease: "power3.out",
                    overwrite: "auto"
                });
            });
        };

        window.addEventListener("mousemove", moveSnake);
        return () => window.removeEventListener("mousemove", moveSnake);

    }, [isOpen, config]);

    const generateSourceCode = () => {
        return `
// Magnetic Ribbon Logic
import gsap from "gsap";

// Mouse Follow Loop
window.addEventListener("mousemove", (e) => {
  const d = \`M0,50% Q\${e.x},\${e.y} 100%,50%\`;
  gsap.to("#path", { 
      attr: { d }, 
      duration: ${1 - config.damping} 
  });
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            {/* Left Pane: Preview */}
            <div className="flex-1 relative overflow-hidden bg-[#eee] flex items-center justify-center border-r border-[#1a1a1a]">

                {/* Trigger Dot */}
                {!isOpen && (
                    <div
                        onClick={toggleMenu}
                        className="trigger-dot w-12 h-12 rounded-full bg-vanta-accent absolute top-0 left-0 cursor-pointer z-50 mix-blend-multiply hover:scale-125 transition-transform"
                    />
                )}

                {/* Close Button */}
                {isOpen && (
                    <button onClick={toggleMenu} className="absolute top-10 right-10 z-50 p-2 bg-black/10 rounded-full hover:bg-black hover:text-white transition-colors">
                        <X />
                    </button>
                )}

                {/* Overlay */}
                <div className={`absolute inset-0 pointer-events-none ${isOpen ? 'visible' : 'invisible'}`}>
                    <svg className="w-full h-full absolute top-0 left-0 overflow-visible">
                        <path
                            id="ribbon-path"
                            d="M0,500 Q500,500 1000,500"
                            fill="none"
                            stroke="#0070F3"
                            strokeWidth="2"
                            opacity="0"
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                        {['HOME', 'WORK', 'ABOUT', 'CONTACT'].map((text) => (
                            <div key={text} className="magnetic-link absolute p-4 bg-white shadow-xl rounded-lg cursor-pointer hover:bg-black hover:text-white transition-colors">
                                <span className="font-bold text-xl tracking-widest">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hint */}
                <div className="absolute bottom-10 text-xs text-gray-400 uppercase tracking-widest pointer-events-none">
                    {isOpen ? "Move cursor to bend reality" : "Catch the dot"}
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator
                title="Magnetic_Field"
                description="Attraction force settings"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Field_Strength"
                    val={config.strength}
                    min={0.1} max={1.5} step={0.1}
                    onChange={(v) => setConfig(prev => ({ ...prev, strength: v }))}
                />
                <ParamSlider
                    label="Viscosity"
                    val={config.damping}
                    min={0.1} max={0.9} step={0.1}
                    onChange={(v) => setConfig(prev => ({ ...prev, damping: v }))}
                />
            </Configurator>
        </div>
    );
}
