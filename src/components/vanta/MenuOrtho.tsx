"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Box } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuOrtho() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.set(".ortho-item", { transformStyle: "preserve-3d" });
            tl.fromTo(".ortho-item", {
                opacity: 0,
                rotateX: -90,
                y: 100,
                z: -200
            }, {
                opacity: 1,
                rotateX: 0,
                y: 0,
                z: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "expo.out"
            });
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".ortho-item", { opacity: 0, rotateX: 90, y: -100, duration: 0.3 });
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function OrthoNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".item", 
        { opacity: 0, rotateX: -90, y: 100, z: -200 }, 
        { opacity: 1, rotateX: 0, y: 0, z: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "expo.out" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center perspective-[1000px]">
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono">
        {isOpen ? "CLOSE" : "MENU"}
      </button>
      <div className="flex flex-col gap-4">
        {["ARCHITECTURE", "DESIGN", "SYSTEMS"].map(item => (
          <div key={item} className="item bg-white/5 border border-white/10 p-8 w-80 text-center">
            <a className="text-4xl font-black text-white">{item}</a>
          </div>
        ))}
      </div>
    </div>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-[#0a0a0a] flex items-center justify-center [perspective:1200px]">
                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="group w-24 h-24  flex items-center justify-center hover:bg-white/5 transition-colors border border-white/10"
                    >
                        <Box className="text-vanta-accent w-10 h-10 group-hover:rotate-45 transition-transform" />
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-4 z-10">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white hover:scale-110 transition-transform"><X /></button>
                        {['STRUCTURE', 'VOXEL', 'ISOMETRIC', 'ORTHO'].map((text, i) => (
                            <div key={i} className="ortho-item bg-white/5 border border-white/10 p-6 w-72 text-center group hover:bg-vanta-accent transition-colors cursor-pointer">
                                <span className="text-2xl font-black text-white group-hover:text-black">{text}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Ortho_Perspective", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
