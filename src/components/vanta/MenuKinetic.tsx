"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuKinetic() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        const tl = gsap.timeline();

        if (open) {
            tl.to(".overlay-bg", { yPercent: 0, duration: 0.6, ease: "power4.inOut" })
                .fromTo(".nav-link",
                    { yPercent: 200, skewY: config.skew },
                    { yPercent: 0, skewY: 0, duration: config.duration, stagger: config.stagger, ease: "expo.out" },
                    "-=0.2"
                );
        } else {
            tl.to(".nav-link", { yPercent: -200, skewY: -config.skew, duration: 0.5, stagger: { each: 0.03, from: "end" }, ease: "power2.in" })
                .to(".overlay-bg", { yPercent: -100, duration: 0.5, ease: "power3.inOut" }, "-=0.2")
                .set(".overlay-bg", { yPercent: 100 });
        }
    });

    const sourceTemplate = `
import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function KineticNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    const tl = gsap.timeline();
    if (state) {
      tl.to(".bg", { yPercent: 0, duration: 0.6, ease: "power4.inOut" })
        .to(".link", { yPercent: 0, skewY: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "expo.out" });
    } else {
      tl.to(".bg", { yPercent: -100, duration: 0.5 });
    }
  });

  return (
    <div ref={container} className="fixed inset-0 overflow-hidden">
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white">
        {isOpen ? "CLOSE" : "MENU"}
      </button>
      <div className="bg absolute inset-0 bg-black translate-y-full" />
      <div className="flex flex-col items-center justify-center h-full">
        {["HOME", "WORK", "ABOUT"].map(item => (
          <div key={item} className="overflow-hidden">
            <a className="link block text-9xl font-black text-white translate-y-[200%] skew-y-[{{SKEW}}deg]">{item}</a>
          </div>
        ))}
      </div>
    </div>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative bg-[#e0e0e0] overflow-hidden">
                <button
                    onClick={() => toggleMenu(!isOpen)}
                    className="absolute top-10 right-10 z-50 font-bold mix-blend-difference text-white uppercase"
                >
                    {isOpen ? <X /> : "MENU"}
                </button>

                <div className="overlay-bg absolute inset-0 bg-black translate-y-full z-40" />
                <div className={`absolute inset-0 z-40 flex flex-col items-center justify-center ${isOpen ? 'visible' : 'invisible'}`}>
                    {["PROJECTS", "AGENCY", "CAREERS"].map((menu, i) => (
                        <div key={i} className="overflow-hidden">
                            <a href="#" className="nav-link block text-8xl font-black text-white hover:text-vanta-accent transition-colors">
                                {menu}
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Kinetic_Stagger", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Shear" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}