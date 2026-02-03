"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Clock } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuChrono() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.fromTo(".chrono-link", {
                opacity: 0,
                filter: "blur(40px)",
                x: -100,
            }, {
                opacity: 1,
                filter: "blur(0px)",
                x: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "power2.out"
            });
            tl.fromTo(".chrono-trail", { scaleX: 0 }, { scaleX: 1, duration: 1, stagger: 0.1 }, "-=0.5");
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".chrono-link", { opacity: 0, filter: "blur(20px)", x: 100, duration: 0.3 });
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function ChronoNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", 
        { opacity: 0, filter: "blur(40px)", x: -100 }, 
        { opacity: 1, filter: "blur(0px)", x: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "power2.out" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden">
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono">
        {isOpen ? "CLOSE" : "TIME"}
      </button>
      <div className="flex flex-col gap-12">
        {["PAST", "PRESENT", "FUTURE"].map(item => (
          <div key={item} className="relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 origin-left" />
            <a className="link relative block text-9xl font-thin tracking-tighter text-white hover:text-vanta-accent transition-colors">
              {item}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="group w-24 h-24 border border-white/20 flex items-center justify-center hover:bg-white/5 transition-colors"
                    >
                        <Clock className="text-white w-10 h-10 group-hover:rotate-180 transition-transform duration-1000" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-12 items-start">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white"><X /></button>
                        {['TIMESTAMP', 'INTERVAL', 'DURATION', 'VELOCITY'].map((text, i) => (
                            <div key={i} className="relative group">
                                <div className="chrono-trail absolute top-1/2 left-0 w-[120%] h-[1px] bg-vanta-accent/30 origin-left scale-x-0" />
                                <a href="#" className="chrono-link relative block text-7xl md:text-9xl font-thin tracking-tighter text-white hover:text-vanta-accent transition-all duration-500 hover:tracking-[0.1em]">
                                    {text}
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Chrono_Blur", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
