"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, QrCode } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuGhost() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.to(".noise-overlay", { opacity: 0.2, duration: 0.1, repeat: 5, yoyo: true })
                .fromTo(".ghost-link", {
                    opacity: 0,
                    skewX: config.skew,
                    filter: "blur(20px)"
                }, {
                    opacity: 1,
                    skewX: 0,
                    filter: "blur(0px)",
                    duration: config.duration,
                    stagger: config.stagger,
                    ease: "power4.out"
                });
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".ghost-link", { opacity: 0, skewX: -config.skew, filter: "blur(20px)", duration: 0.3 });
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function GhostNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", 
        { opacity: 0, skewX: {{SKEW}}, filter: "blur(20px)" }, 
        { opacity: 1, skewX: 0, filter: "blur(0px)", duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "power4.out" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="absolute inset-0 noise opacity-10 pointer-events-none" />
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono">
        {isOpen ? "EXIT" : "INIT"}
      </button>
      <div className="flex flex-col gap-8">
        {["GHOST_01", "GHOST_02", "GHOST_03"].map(item => (
          <a key={item} className="link block text-9xl font-black text-white mix-blend-difference hover:text-vanta-accent transition-colors">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                <div className="noise-overlay absolute inset-0 bg-[url('https://media.giphy.com/media/oEI9uWU0WMrQmToJRT/giphy.gif')] bg-cover opacity-0 pointer-events-none mix-blend-screen" />

                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="group relative w-32 h-32 border border-[#222] flex items-center justify-center hover:bg-vanta-accent transition-colors"
                    >
                        <QrCode className="text-white w-12 h-12 group-hover:scale-110 transition-transform" />
                        <span className="absolute bottom-4 text-[8px] uppercase tracking-[0.3em] text-[#444]">Scan_To_Enter</span>
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-10 items-center z-10 w-full">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white hover:rotate-90 transition-transform"><X /></button>
                        {['SYSTEM_VOID', 'NULL_SECTOR', 'GHOST_DATA', 'SHADOW_ENTRY'].map((text, i) => (
                            <a key={i} href="#" className="ghost-link text-6xl md:text-9xl font-black text-[#1a1a1a] hover:text-white transition-all duration-500 uppercase tracking-tighter mix-blend-difference">
                                {text}
                            </a>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Ghost_Mask", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}