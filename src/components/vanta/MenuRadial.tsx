"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Target } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuRadial() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.fromTo(".radial-link", {
                opacity: 0,
                scale: 0,
                x: (i) => Math.cos((i * 90) * (Math.PI / 180)) * 200,
                y: (i) => Math.sin((i * 90) * (Math.PI / 180)) * 200,
            }, {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "power2.out"
            });
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".radial-link", { opacity: 0, scale: 0.5, duration: 0.3 });
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function RadialNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", 
        { 
          opacity: 0, 
          scale: 0,
          x: (i) => Math.cos((i * 60) * (Math.PI / 180)) * 200,
          y: (i) => Math.sin((i * 60) * (Math.PI / 180)) * 200,
        }, 
        { opacity: 1, scale: 1, x: 0, y: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "power2.out" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center">
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono">
        {isOpen ? "EXIT" : "INIT"}
      </button>
      <div className="relative flex items-center justify-center w-80 h-80">
        {["NORTH", "EAST", "SOUTH", "WEST"].map((item, i) => (
          <a key={item} className="link absolute text-4xl font-black text-white hover:text-vanta-accent transition-colors">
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
                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="group w-24 h-24 border border-vanta-accent rounded-full flex items-center justify-center hover:bg-vanta-accent/10 transition-colors"
                    >
                        <Target className="text-vanta-accent w-10 h-10 group-hover:scale-110 transition-transform" />
                    </button>
                )}

                {isOpen && (
                    <div className="relative flex items-center justify-center w-[600px] h-[600px]">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white"><X /></button>
                        {['CORE_01', 'AXIS_02', 'VECT_03', 'NODE_04'].map((text, i) => (
                            <a key={i} href="#" className="radial-link absolute text-5xl md:text-7xl font-black text-white hover:text-vanta-accent transition-all hover:tracking-widest">
                                {text}
                            </a>
                        ))}
                        <div className="absolute inset-0 border border-vanta-accent/20 rounded-full animate-pulse" />
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Radial_Panic", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
