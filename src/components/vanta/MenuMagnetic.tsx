"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuMagnetic() {
    const scope = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            const tl = gsap.timeline();
            tl.fromTo(".magnetic-link", {
                opacity: 0,
                x: -50,
                skewY: config.skew
            }, {
                opacity: 1,
                x: 0,
                skewY: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "elastic.out(1, 0.75)"
            });
            tl.fromTo(pathRef.current, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 1.5 }, "-=0.5");
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".magnetic-link", { opacity: 0, x: 50, duration: 0.3 });
        }
    });

    // Magnetic Path Physics
    useEffect(() => {
        if (!isOpen) return;

        const onMouseMove = (e: MouseEvent) => {
            if (!pathRef.current || !scope.current) return;
            const rect = scope.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Update SVG path with Bezier curve towards mouse
            const midX = rect.width / 2;
            const midY = rect.height / 2;
            const controlX = midX + (x - midX) * 0.5;
            const controlY = midY + (y - midY) * 0.5;

            gsap.to(pathRef.current, {
                attr: { d: `M0,${midY} Q${controlX},${controlY} ${rect.width},${midY}` },
                duration: 0.6,
                ease: "power2.out"
            });
        };

        window.addEventListener("mousemove", onMouseMove);
        return () => window.removeEventListener("mousemove", onMouseMove);
    }, [isOpen]);

    const sourceTemplate = `
import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function MagneticNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const pathRef = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", 
        { opacity: 0, skewY: {{SKEW}} }, 
        { opacity: 1, skewY: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "elastic.out(1, 0.75)" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden">
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <path ref={pathRef} stroke="white" strokeWidth="1" fill="transparent" />
      </svg>
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white font-mono">
        {isOpen ? "CLOSE" : "OPEN"}
      </button>
      <div className="flex flex-col gap-10">
        {["ALPHA", "BETA", "GAMMA"].map(item => (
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
                <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#eee]">
                    <path ref={pathRef} strokeWidth="200" fill="transparent" />
                </svg>

                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="w-8 h-8 rounded-full bg-black hover:scale-150 transition-transform duration-500 cursor-pointer"
                    />
                )}

                {isOpen && (
                    <div className="flex flex-col gap-6 z-10 w-full items-center">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-black hover:rotate-90 transition-transform"><X /></button>
                        {['RIBBON_01', 'ELASTIC_NAV', 'BEZIER_LINK', 'PROXIMITY'].map((text, i) => (
                            <a key={i} href="#" className="magnetic-link text-6xl md:text-9xl font-black text-black hover:underline decoration-vanta-accent transition-all decoration-8">
                                {text}
                            </a>
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Magnetic_Ribbon", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
