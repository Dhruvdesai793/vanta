"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Split } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuFracture() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        splitDistance: 20,
        angle: 0
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();

        gsap.fromTo(".fracture-container", {
            gap: "0px"
        }, {
            gap: "10px",
            duration: 0.5,
            stagger: 0.1
        });
    });

    const closeMenu = contextSafe(() => {
        playThud();
        setIsOpen(false);
    });

    // Hover Fracture Logic
    useGSAP(() => {
        if (!isOpen) return;

        const items = gsap.utils.toArray<HTMLElement>(".fracture-item");
        items.forEach(item => {
            const top = item.querySelector(".fracture-top");
            const bottom = item.querySelector(".fracture-bottom");

            item.addEventListener("mouseenter", () => {
                gsap.to(top, { x: -config.splitDistance, opacity: 0.8, duration: 0.3 });
                gsap.to(bottom, { x: config.splitDistance, opacity: 0.8, duration: 0.3 });
            });

            item.addEventListener("mouseleave", () => {
                gsap.to([top, bottom], { x: 0, opacity: 1, duration: 0.3 });
            });
        });

    }, [isOpen, config]);

    const generateSourceCode = () => {
        return `
// Fracture Split Logic
gsap.to(".top-half", { x: -${config.splitDistance} });
gsap.to(".bottom-half", { x: ${config.splitDistance} });
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-white text-black flex items-center justify-center">
                {!isOpen && (
                    <button
                        onClick={openMenu}
                        className="group w-24 h-24 bg-black flex items-center justify-center hover:scale-95 transition-transform"
                    >
                        <Split className="text-white w-8 h-8 group-hover:rotate-90 transition-transform" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col items-center fracture-container">
                        <button onClick={closeMenu} className="absolute top-10 right-10 text-black hover:rotate-90 transition-transform"><X /></button>
                        {['SEISMIC', 'TECTONIC', 'RIFT', 'FAULT'].map((text, i) => (
                            <div key={i} className="fracture-item relative h-24 md:h-32 w-[600px] cursor-pointer">
                                {/* Top Half (Clipped) */}
                                <div className="fracture-top absolute inset-0 overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)" }}>
                                    <span className="text-8xl md:text-9xl font-black uppercase tracking-tighter absolute top-0 left-1/2 -translate-x-1/2">
                                        {text}
                                    </span>
                                </div>

                                {/* Bottom Half (Clipped) */}
                                <div className="fracture-bottom absolute inset-0 overflow-hidden" style={{ clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)" }}>
                                    <span className="text-8xl md:text-9xl font-black uppercase tracking-tighter absolute top-0 left-1/2 -translate-x-1/2">
                                        {text}
                                    </span>
                                </div>

                                {/* Reveal Text Behind? */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity z-[-1]">
                                    <span className="text-xs font-mono bg-black text-white px-2">EXPLORE</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                title="Seismic_Split"
                description="Shear Distance"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Split_Distance"
                    val={config.splitDistance}
                    min={10} max={100} step={5}
                    onChange={(v) => setConfig(prev => ({ ...prev, splitDistance: v }))}
                />
            </Configurator>
        </div>
    );
}
