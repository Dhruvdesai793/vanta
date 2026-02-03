"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Droplets } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuLiquid() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.fromTo(".liquid-circle", {
                scale: 0,
                xPercent: 0,
                yPercent: 0
            }, {
                scale: 1,
                duration: 1.2,
                ease: "elastic.out(1, 0.3)"
            });
            tl.fromTo(".liquid-link", {
                opacity: 0,
                y: 50
            }, {
                opacity: 1,
                y: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "power4.out"
            }, "-=0.8");
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".liquid-link", { opacity: 0, y: 50, duration: 0.3 });
            tl.to(".liquid-circle", { scale: 0, duration: 0.5, ease: "power2.in" }, "-=0.2");
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function LiquidNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".circle", { scale: 0 }, { scale: 1, duration: 1.2, ease: "elastic.out(1, 0.3)" });
      gsap.fromTo(".link", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "power4.out" },
        "-=0.8"
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-white flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black circle scale-0 rounded-full" />
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono mix-blend-difference">
        {isOpen ? "CLOSE" : "MENU"}
      </button>
      <div className="flex flex-col gap-8 relative z-10 text-center">
        {["FLOW", "WAVE", "PULSE"].map(item => (
          <a key={item} className="link block text-8xl font-black text-white mix-blend-difference hover:text-vanta-accent transition-colors">
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-white flex items-center justify-center">
                <div className="liquid-circle absolute w-[150vmax] h-[150vmax] bg-black rounded-full scale-0" />

                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="w-16 h-16 rounded-full bg-black flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <Droplets className="text-white" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-6 z-10 text-center">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white mix-blend-difference"><X /></button>
                        {['VISCOUS', 'SURFACE', 'TENSION', 'FLOW'].map((text, i) => (
                            <a key={i} href="#" className="liquid-link text-6xl md:text-8xl font-black text-white hover:text-vanta-accent transition-all">
                                {text}
                            </a>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Liquid_Goo", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
