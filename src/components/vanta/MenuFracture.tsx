"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Scissors } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuFracture() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.fromTo(".fracture-top", { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: "power4.inOut" })
                .fromTo(".fracture-bottom", { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power4.inOut" }, "<")
                .fromTo(".fracture-link", {
                    opacity: 0,
                    y: 100,
                    skewY: config.skew
                }, {
                    opacity: 1,
                    y: 0,
                    skewY: 0,
                    duration: config.duration,
                    stagger: config.stagger,
                    ease: "expo.out"
                }, "-=0.2");
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".fracture-link", { opacity: 0, y: -100, duration: 0.3 });
            tl.to(".fracture-top", { yPercent: -100, duration: 0.4 }, "-=0.1");
            tl.to(".fracture-bottom", { yPercent: 100, duration: 0.4 }, "<");
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function FractureNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      const tl = gsap.timeline();
      tl.to(".top", { yPercent: 0, duration: 0.6, ease: "power4.inOut" })
        .to(".bottom", { yPercent: 0, duration: 0.6, ease: "power4.inOut" }, "<")
        .fromTo(".link", 
          { opacity: 0, y: 100, skewY: {{SKEW}} }, 
          { opacity: 1, y: 0, skewY: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "expo.out" },
          "-=0.2"
        );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 overflow-hidden flex items-center justify-center">
      <div className="top absolute inset-x-0 top-0 h-1/2 bg-black -translate-y-full" />
      <div className="bottom absolute inset-x-0 bottom-0 h-1/2 bg-black translate-y-full" />
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono mix-blend-difference">
        {isOpen ? "CLOSE" : "SPLIT"}
      </button>
      <div className="flex flex-col gap-6 relative z-10">
        {["FRACTURE", "SPLIT", "DIVIDE"].map(item => (
          <a key={item} className="link block text-9xl font-black text-white hover:text-vanta-accent transition-colors">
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
                <div className="fracture-top absolute top-0 left-0 w-full h-1/2 bg-black z-0 -translate-y-full" />
                <div className="fracture-bottom absolute bottom-0 left-0 w-full h-1/2 bg-black z-0 translate-y-full" />

                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="group w-24 h-24 border border-black flex items-center justify-center hover:bg-black transition-colors"
                    >
                        <Scissors className="text-black group-hover:text-white group-hover:rotate-180 transition-all" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-8 z-10 text-center">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white"><X /></button>
                        {['FRAGMENT', 'SPLIT', 'VOID', 'SHATTER'].map((text, i) => (
                            <a key={i} href="#" className="fracture-link text-6xl md:text-9xl font-black text-white hover:text-vanta-accent transition-all">
                                {text}
                            </a>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Fracture_Slide", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
