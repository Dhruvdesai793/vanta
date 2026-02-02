"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Clock } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuChrono() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        lag: 0.1,
        copies: 5
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();

        // Staggered Entrance of Main Links
        gsap.fromTo(".chrono-main", {
            x: -100,
            opacity: 0,
            skewX: 45
        }, {
            x: 0,
            opacity: 1,
            skewX: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out"
        });
    });

    const closeMenu = contextSafe(() => {
        playThud();
        const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
        tl.to(".chrono-main", { opacity: 0, x: 100, duration: 0.3 });
    });

    // Trail Logic
    useGSAP(() => {
        if (!isOpen) return;

        const links = gsap.utils.toArray<HTMLElement>(".chrono-item");
        links.forEach(link => {
            const main = link.querySelector(".chrono-main");
            const trails = link.querySelectorAll(".chrono-trail");

            link.addEventListener("mousemove", (e) => {
                const rect = link.getBoundingClientRect();
                const x = (e as MouseEvent).clientX - rect.left;

                // Main moves slightly
                gsap.to(main, { x: x * 0.1, duration: 0.2 });

                // Trails lag behind
                trails.forEach((trail, i) => {
                    gsap.to(trail, {
                        x: x * 0.1,
                        duration: 0.2 + ((i + 1) * config.lag),
                        opacity: 0.5 - (i * 0.1),
                        ease: "power2.out"
                    });
                });
            });

            link.addEventListener("mouseleave", () => {
                gsap.to([main, trails], { x: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
            });
        });

    }, [isOpen, config]);

    const generateSourceCode = () => {
        return `
// Chrono Blur Logic
trails.forEach((trail, i) => {
  gsap.to(trail, {
    x: mouseX,
    duration: 0.2 + ((i + 1) * ${config.lag}),
    opacity: ${0.5} - (i * 0.1)
  });
});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
                {!isOpen && (
                    <button
                        onClick={openMenu}
                        className="group w-24 h-24 rounded-full border border-vanta-accent flex items-center justify-center hover:bg-vanta-accent transition-colors"
                    >
                        <Clock className="text-white w-8 h-8 group-hover:rotate-[360deg] transition-transform duration-1000" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-12 items-center">
                        <button onClick={closeMenu} className="absolute top-10 right-10 text-white"><X /></button>
                        {['TIMELINE', 'PAST', 'PRESENT', 'FUTURE'].map((text, i) => (
                            <div key={i} className="chrono-item relative cursor-pointer group">
                                {/* Trails (Ghosts) */}
                                {Array.from({ length: config.copies }).map((_, j) => (
                                    <span key={j} className="chrono-trail absolute top-0 left-0 text-6xl md:text-9xl font-black text-vanta-accent mix-blend-screen pointer-events-none select-none blur-sm" style={{ opacity: 0 }}>
                                        {text}
                                    </span>
                                ))}

                                {/* Main Text */}
                                <span className="chrono-main relative z-10 block text-6xl md:text-9xl font-black text-white mix-blend-difference">
                                    {text}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                title="Motion_Trails"
                description="Temporal Lag"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Lag_Seconds"
                    val={config.lag}
                    min={0.05} max={0.5} step={0.05}
                    onChange={(v) => setConfig(prev => ({ ...prev, lag: v }))}
                />
            </Configurator>
        </div>
    );
}
