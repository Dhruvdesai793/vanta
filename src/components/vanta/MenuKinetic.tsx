"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";

export function MenuKinetic() {
    const scope = useRef<HTMLDivElement>(null);
    const [config, setConfig] = useState({
        stagger: 0.03,
        duration: 0.8,
        skew: 10,
    });

    const { contextSafe } = useGSAP({ scope });

    const onMouseEnter = contextSafe(() => {
        gsap.to(".vanta-char", {
            yPercent: -100,
            skewY: config.skew,
            stagger: config.stagger,
            duration: config.duration,
            ease: "expo.inOut",
        });
        gsap.to(".vanta-ghost", {
            yPercent: -100,
            skewY: 0,
            stagger: config.stagger,
            duration: config.duration,
            ease: "expo.inOut",
        });
    });

    const onMouseLeave = contextSafe(() => {
        gsap.to(".vanta-char", {
            yPercent: 0,
            skewY: 0,
            stagger: config.stagger,
            duration: config.duration,
            ease: "expo.out",
        });
        gsap.to(".vanta-ghost", {
            yPercent: 0,
            skewY: config.skew,
            stagger: config.stagger,
            duration: config.duration,
            ease: "expo.out",
        });
    });

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505] text-white">
            {/* Left Pane: Preview */}
            <div className="flex-1 flex items-center justify-center relative border-r border-[#1a1a1a]">
                <div className="absolute top-6 left-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-vanta-accent animate-pulse" />
                    <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500">System_Active</span>
                </div>

                <nav
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                    className="cursor-none overflow-hidden h-[80px]"
                >
                    <div className="flex text-7xl font-light tracking-tighter uppercase pointer-events-none">
                        {["K", "I", "N", "E", "T", "I", "C"].map((char, i) => (
                            <span key={i} className="relative flex flex-col">
                                <span className="vanta-char inline-block">{char}</span>
                                <span className="vanta-ghost absolute top-full left-0 inline-block text-vanta-accent">
                                    {char}
                                </span>
                            </span>
                        ))}
                    </div>
                </nav>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator title="Modulation" description="Adjusting physical properties">
                <ParamSlider
                    label="Timing_Stagger"
                    val={config.stagger}
                    step={0.01} min={0} max={0.15}
                    onChange={(v) => setConfig(prev => ({ ...prev, stagger: v }))}
                />
                <ParamSlider
                    label="Motion_Duration"
                    val={config.duration}
                    step={0.1} min={0.3} max={1.5}
                    onChange={(v) => setConfig(prev => ({ ...prev, duration: v }))}
                />
                <ParamSlider
                    label="Shear_Intensity"
                    val={config.skew}
                    step={1} min={0} max={30}
                    onChange={(v) => setConfig(prev => ({ ...prev, skew: v }))}
                />
            </Configurator>
        </div>
    );
}