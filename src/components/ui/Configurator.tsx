"use client";

import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ParamSliderProps {
    label: string;
    val: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
}

export function ParamSlider({ label, val, min, max, step, onChange }: ParamSliderProps) {
    return (
        <div className="flex flex-col gap-4 group">
            <div className="flex justify-between items-baseline">
                <span className="text-[9px] uppercase tracking-tighter text-gray-500 group-hover:text-vanta-accent transition-colors">
                    {label}
                </span>
                <span className="text-[11px] font-bold text-white/40 tabular-nums">
                    {val.toFixed(2)}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={val}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-[1px] bg-[#222] appearance-none cursor-pointer accent-vanta-accent focus:outline-none"
            />
        </div>
    );
}

interface ConfiguratorProps {
    title?: string;
    description?: string;
    children: React.ReactNode;
    onExport?: () => string; // Changed to return string
}

export function Configurator({
    title = "Modulation",
    description = "Adjusting physical properties",
    children,
    onExport
}: ConfiguratorProps) {
    const [toastVisible, setToastVisible] = useState(false);
    const toastRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (toastVisible) {
            const tl = gsap.timeline({
                onComplete: () => setToastVisible(false)
            });

            tl.fromTo(toastRef.current, {
                y: 20, opacity: 0
            }, {
                y: 0, opacity: 1, duration: 0.3, ease: "back.out"
            })
                .to(toastRef.current, {
                    y: -20, opacity: 0, duration: 0.3, delay: 1.5
                });
        }
    }, [toastVisible]);

    const handleExport = async () => {
        if (onExport) {
            const code = onExport();
            try {
                await navigator.clipboard.writeText(code);
                setToastVisible(true);
            } catch (err) {
                console.error("Failed to copy", err);
            }
        }
    };

    return (
        <aside className="w-80 p-8 flex flex-col gap-10 bg-[#080808] border-l border-[#1a1a1a] h-full overflow-y-auto relative">
            <header className="space-y-1 shrink-0">
                <h3 className="text-[11px] uppercase tracking-widest text-white font-bold">
                    {title}
                </h3>
                <p className="text-[9px] text-gray-600 uppercase">
                    {description}
                </p>
            </header>

            <div className="space-y-8 shrink-0">
                {children}
            </div>

            <div className="mt-auto space-y-4 shrink-0 pt-8">
                <div className="p-4 bg-vanta-accent/5 border border-vanta-accent/20 rounded-sm">
                    <p className="text-[9px] leading-relaxed text-vanta-accent/80 font-mono">
            // DATA_READY: Copy the generated GSAP timeline for production use.
                    </p>
                </div>
                <button
                    onClick={handleExport}
                    className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-vanta-accent hover:text-white transition-colors"
                >
                    Export Code
                </button>
            </div>

            {/* Toast Notification */}
            {toastVisible && (
                <div ref={toastRef} className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-vanta-accent text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest pointer-events-none">
                    Copied to Clipboard
                </div>
            )}
        </aside>
    );
}
