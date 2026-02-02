"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";

export function MenuMagnetic() {
    const container = useRef<HTMLDivElement>(null);
    const [config, setConfig] = useState({
        strength: 0.5,
        damping: 0.2
    });

    useGSAP(() => {
        const links = gsap.utils.toArray<HTMLElement>(".magnetic-link");

        links.forEach((link) => {
            const xTo = gsap.quickTo(link, "x", { duration: 1 - config.damping, ease: "power3" });
            const yTo = gsap.quickTo(link, "y", { duration: 1 - config.damping, ease: "power3" });
            const textXTo = gsap.quickTo(link.querySelector(".link-text"), "x", { duration: 0.5, ease: "power2" });
            const textYTo = gsap.quickTo(link.querySelector(".link-text"), "y", { duration: 0.5, ease: "power2" });

            link.addEventListener("mousemove", (e) => {
                const { clientX, clientY } = e;
                const { left, top, width, height } = link.getBoundingClientRect();
                const x = clientX - (left + width / 2);
                const y = clientY - (top + height / 2);

                xTo(x * config.strength);
                yTo(y * config.strength);

                // Parallax for text
                textXTo(x * config.strength * 0.5);
                textYTo(y * config.strength * 0.5);
            });

            link.addEventListener("mouseleave", () => {
                xTo(0);
                yTo(0);
                textXTo(0);
                textYTo(0);
            });
        });

    }, [config]);

    return (
        <div ref={container} className="flex w-full h-full bg-[#050505]">
            {/* Left Pane: Preview */}
            <div className="flex-1 flex items-center justify-center">
                <div className="flex flex-col gap-12 items-center">
                    {['HOME', 'WORK', 'ABOUT', 'CONTACT'].map((text) => (
                        <div key={text} className="relative magnetic-link p-10 cursor-pointer text-center group">
                            {/* Hover area indicator (optional) */}
                            <div className="absolute inset-0 rounded-full border border-vanta-gray opacity-0 group-hover:opacity-20 transition-opacity duration-500 scale-150" />

                            <h2 className="link-text text-6xl font-light tracking-[0.2em] text-[#333] group-hover:text-vanta-accent transition-colors duration-300">
                                {text}
                            </h2>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator title="Magnetic_Field" description="Attraction force parameters">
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
