"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Terminal } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

export function MenuAscii() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            gsap.fromTo(".ascii-link", {
                opacity: 0,
                x: -20
            }, {
                opacity: 1,
                x: 0,
                duration: config.duration,
                stagger: config.stagger,
                ease: "power2.out"
            });
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".ascii-link", { opacity: 0, duration: 0.2 });
        }
    });

    const sourceTemplate = `
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CHARS = "${CHARS}";

export default function AsciiNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", 
        { opacity: 0, x: -20 }, 
        { opacity: 1, x: 0, duration: {{DURATION}}, stagger: {{STAGGER}}, ease: "power2.out" }
      );
    }
  });

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center font-mono">
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white">
        {isOpen ? "CLOSE" : "MENU"}
      </button>
      <div className="flex flex-col gap-6">
        {["DASHBOARD", "ANALYTICS", "SETTINGS"].map(item => (
          <AsciiLink key={item} text={item} />
        ))}
      </div>
    </div>
  );
}

function AsciiLink({ text }) {
  const [display, setDisplay] = useState(text);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!hover) { setDisplay(text); return; }
    const interval = setInterval(() => {
      setDisplay(text.split('').map(c => Math.random() > 0.5 ? CHARS[Math.floor(Math.random() * CHARS.length)] : c).join(''));
    }, 50);
    return () => clearInterval(interval);
  }, [hover, text]);

  return (
    <a onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} 
       className="link text-8xl font-black text-white hover:text-vanta-accent transition-colors cursor-pointer">
      {display}
    </a>
  );
}`;

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center font-mono">
                {!isOpen && (
                    <button
                        onClick={() => toggleMenu(true)}
                        className="w-full h-full flex items-center justify-center flex-col gap-4 hover:bg-white/5 transition-colors group"
                    >
                        <Terminal className="text-vanta-accent w-12 h-12" />
                        <span className="text-white text-xs group-hover:underline">INIT_SYSTEM</span>
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-6 items-start">
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white"><X /></button>
                        {['DASHBOARD', 'ANALYTICS', 'SETTINGS', 'LOGOUT'].map((text, i) => (
                            <AsciiLink key={i} text={text} speed={50} />
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                onExport={() => exportCurrentCode("Ascii_Distort", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}

function AsciiLink({ text, speed }: { text: string, speed: number }) {
    const [display, setDisplay] = useState(text);
    const [hover, setHover] = useState(false);

    useEffect(() => {
        if (!hover) {
            setDisplay(text);
            return;
        }

        const interval = setInterval(() => {
            const scrambled = text.split('').map((char, index) => {
                if (Math.random() > 0.5) return CHARS[Math.floor(Math.random() * CHARS.length)];
                return char;
            }).join('');
            setDisplay(scrambled);
        }, speed);

        return () => clearInterval(interval);
    }, [hover, text, speed]);

    return (
        <a
            href="#"
            className="ascii-link text-6xl md:text-8xl font-black text-[#333] hover:text-vanta-accent transition-colors select-none"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            {display}
        </a>
    );
}
