"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";

export function MenuOrtho() {
    const container = useRef<HTMLDivElement>(null);
    const [config, setConfig] = useState({
        rotateX: 20,
        rotateY: -20,
        depth: 50
    });

    useGSAP(() => {
        gsap.set(".ortho-stage", { perspective: 1000, transformStyle: "preserve-3d" });
        gsap.set(".ortho-item", { transformStyle: "preserve-3d" });

        // Base Rotation from config
        gsap.to(".ortho-container", {
            rotateX: config.rotateX,
            rotateY: config.rotateY,
            duration: 0.5,
            ease: "power2.out"
        });

        // Hover Logic
        const items = gsap.utils.toArray<HTMLElement>(".ortho-item");
        items.forEach((item) => {
            const text = item.querySelector(".ortho-text");
            const shadow = item.querySelector(".ortho-shadow");

            item.addEventListener("mouseenter", () => {
                gsap.to(text, {
                    z: config.depth,
                    color: "white",
                    duration: 0.4,
                    ease: "back.out(1.7)"
                });
                gsap.to(shadow, {
                    opacity: 1,
                    x: 10,
                    y: 10,
                    duration: 0.4
                });
            });

            item.addEventListener("mouseleave", () => {
                gsap.to(text, {
                    z: 0,
                    color: "#333",
                    duration: 0.4,
                    ease: "power2.out"
                });
                gsap.to(shadow, {
                    opacity: 0,
                    x: 0,
                    y: 0,
                    duration: 0.4
                });
            });
        });

    }, [config]);

    return (
        <div ref={container} className="flex w-full h-full bg-[#e0e0e0] text-black">
            {/* Left Pane: Preview (Light Mode for Ortho contrast) */}
            <div className="flex-1 flex items-center justify-center ortho-stage overflow-hidden">
                <div className="ortho-container flex flex-col gap-0 items-center transform-gpu">
                    {['PROJECTS', 'SERVICES', 'AGENCY', 'CONTACT'].map((text) => (
                        <div key={text} className="ortho-item relative cursor-pointer px-10 py-2">
                            {/* Shadow Plane */}
                            <h2 className="ortho-shadow text-8xl font-black text-black/10 absolute top-0 left-0 select-none opacity-0">
                                {text}
                            </h2>
                            {/* Text Plane */}
                            <h2 className="ortho-text text-8xl font-black text-[#333] relative z-10 transition-colors">
                                {text}
                            </h2>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator title="Projection_Matrix" description="Isometric View Control">
                <ParamSlider
                    label="Rotation_X"
                    val={config.rotateX}
                    min={-45} max={45} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, rotateX: v }))}
                />
                <ParamSlider
                    label="Rotation_Y"
                    val={config.rotateY}
                    min={-45} max={45} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, rotateY: v }))}
                />
                <ParamSlider
                    label="Z_Depth"
                    val={config.depth}
                    min={0} max={100} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, depth: v }))}
                />
            </Configurator>
        </div>
    );
}
