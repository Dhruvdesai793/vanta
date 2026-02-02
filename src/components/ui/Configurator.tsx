"use client";

import React from "react";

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
    onExport?: () => void;
}

export function Configurator({
    title = "Modulation",
    description = "Adjusting physical properties",
    children,
    onExport
}: ConfiguratorProps) {
    return (
        <aside className="w-80 p-8 flex flex-col gap-10 bg-[#080808] border-l border-[#1a1a1a] h-full overflow-y-auto">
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
                    onClick={onExport}
                    className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-vanta-accent hover:text-white transition-colors"
                >
                    Export Code
                </button>
            </div>
        </aside>
    );
}
