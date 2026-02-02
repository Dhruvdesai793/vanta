"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Terminal } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

export function MenuAscii() {
    const scope = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        speed: 50, // ms
        density: 1
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();

        gsap.fromTo(".ascii-link", {
            opacity: 0,
            x: -20
        }, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out"
        });
    });

    const closeMenu = contextSafe(() => {
        playThud();
        const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
        tl.to(".ascii-link", { opacity: 0, duration: 0.2 });
    });

    const generateSourceCode = () => {
        return `
// ASCII Distort Logic
const chars = "${CHARS}";
let interval = setInterval(() => {
  element.innerText = chars[Math.floor(Math.random() * chars.length)];
}, ${config.speed});
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center font-mono">
                {!isOpen && (
                    <button
                        onClick={openMenu}
                        className="w-full h-full flex items-center justify-center flex-col gap-4 hover:bg-white/5 transition-colors group"
                    >
                        <Terminal className="text-vanta-accent w-12 h-12" />
                        <span className="text-white text-xs group-hover:underline">INIT_SYSTEM</span>
                    </button>
                )}

                {isOpen && (
                    <div className="flex flex-col gap-6 items-start">
                        <button onClick={closeMenu} className="absolute top-10 right-10 text-white"><X /></button>
                        {['DASHBOARD', 'ANALYTICS', 'SETTINGS', 'LOGOUT'].map((text, i) => (
                            <AsciiLink key={i} text={text} speed={config.speed} />
                        ))}
                    </div>
                )}
            </div>

            <Configurator
                title="Character_Gen"
                description="Shuffle Parameters"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Shuffle_Speed_ms"
                    val={config.speed}
                    min={10} max={200} step={10}
                    onChange={(v) => setConfig(prev => ({ ...prev, speed: v }))}
                />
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
            {/* Overlay the real text invisibly for a11y, show chaotic text? Or replace? Replacing is cooler. */}
            {display}
        </a>
    );
}
