"use client";

import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function MenuLiquid() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [config, setConfig] = useState({
        stickiness: 10,
        scale: 1.2
    });

    useGSAP(() => {
        // Animate the SVG filter based on config
        gsap.to("#goo feGaussianBlur", {
            attr: { stdDeviation: config.stickiness },
            duration: 0.5
        });
    }, [config]);

    const items = [
        { id: 1, label: "A" },
        { id: 2, label: "B" },
        { id: 3, label: "C" },
        { id: 4, label: "D" }
    ];

    return (
        <div className="flex w-full h-full bg-black">
            {/* Left Pane: Preview */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-[#111]">
                {/* SVG Filter Definition */}
                <svg className="absolute w-0 h-0">
                    <defs>
                        <filter id="goo">
                            <feGaussianBlur in="SourceGraphic" stdDeviation={config.stickiness} result="blur" />
                            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                        </filter>
                    </defs>
                </svg>

                <div
                    className="relative flex flex-col gap-6"
                    style={{ filter: "url(#goo)" }}
                >
                    {items.map((item, i) => (
                        <motion.div
                            key={item.id}
                            layoutId={`item-${item.id}`}
                            className="w-24 h-24 bg-vanta-accent rounded-full flex items-center justify-center cursor-pointer relative z-10"
                            whileHover={{ scale: config.scale }}
                            onHoverStart={() => setActiveIndex(i)}
                            onHoverEnd={() => setActiveIndex(null)}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <span className="text-white font-bold text-2xl">{item.label}</span>

                            {/* Connector Blob */}
                            {activeIndex === i && (
                                <motion.div
                                    className="absolute w-full h-full bg-vanta-accent rounded-full -z-10"
                                    layoutId="connector"
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1.5, x: 20 }} // "Tearing away" effect simulation visually
                                    transition={{ duration: 0.3 }}
                                />
                            )}
                        </motion.div>
                    ))}

                    {/* Background merger element to enhance goo effect? */}
                </div>
            </div>

            {/* Right Pane: Configurator */}
            <Configurator title="Fluid_Dynamics" description="Viscosity control">
                <ParamSlider
                    label="Viscosity"
                    val={config.stickiness}
                    min={0} max={20} step={1}
                    onChange={(v) => setConfig(prev => ({ ...prev, stickiness: v }))}
                />
                <ParamSlider
                    label="Expansion"
                    val={config.scale}
                    min={1} max={2} step={0.1}
                    onChange={(v) => setConfig(prev => ({ ...prev, scale: v }))}
                />
            </Configurator>
        </div>
    );
}
