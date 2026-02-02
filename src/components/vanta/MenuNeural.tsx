"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Network } from "lucide-react";
import { useAudioFeedback } from "@/hooks/useAudioFeedback";

export function MenuNeural() {
    const scope = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [config, setConfig] = useState({
        connectionDist: 150,
        nodeSpeed: 1
    });

    const { playBlip, playThud } = useAudioFeedback();
    const { contextSafe } = useGSAP({ scope });

    const openMenu = contextSafe(() => {
        setIsOpen(true);
        playBlip();

        gsap.fromTo(canvasRef.current, { opacity: 0 }, { opacity: 1, duration: 1 });
        gsap.fromTo(".neural-link", { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, delay: 0.5 });
    });

    const closeMenu = contextSafe(() => {
        playThud();
        const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
        tl.to(".neural-link", { opacity: 0, y: 20, duration: 0.3 });
        tl.to(canvasRef.current, { opacity: 0, duration: 0.5 });
    });

    // Canvas Logic
    useEffect(() => {
        if (!isOpen || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const nodes: { x: number, y: number, vx: number, vy: number }[] = [];
        const nodeCount = 50;

        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * config.nodeSpeed,
                vy: (Math.random() - 0.5) * config.nodeSpeed
            });
        }

        let mouseX = 0;
        let mouseY = 0;

        const onMove = (e: MouseEvent) => {
            if (!scope.current) return;
            const rect = scope.current.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        };
        window.addEventListener("mousemove", onMove);

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#333";
            ctx.strokeStyle = "#444";

            // Add mouse node
            const allNodes = [...nodes, { x: mouseX, y: mouseY, vx: 0, vy: 0 }];

            allNodes.forEach((node, i) => {
                // Move (skip mouse node)
                if (i < nodeCount) {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                    if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                }

                // Draw Node
                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                ctx.fill();

                // Draw Connections
                for (let j = i + 1; j < allNodes.length; j++) {
                    const other = allNodes[j];
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < config.connectionDist) {
                        ctx.globalAlpha = 1 - (dist / config.connectionDist);
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(other.x, other.y);
                        // Highlight mouse connections
                        if (node === allNodes[nodeCount] || other === allNodes[nodeCount]) {
                            ctx.strokeStyle = "#0070F3";
                        } else {
                            ctx.strokeStyle = "#444";
                        }
                        ctx.stroke();
                        ctx.globalAlpha = 1;
                    }
                }
            });

            requestAnimationFrame(render);
        };

        const raf = requestAnimationFrame(render);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
        };

    }, [isOpen, config]);

    const generateSourceCode = () => {
        return `
// Neural Network Logic
// Loop through pairs
if (dist < ${config.connectionDist}) {
   ctx.globalAlpha = 1 - (dist / ${config.connectionDist});
   ctx.stroke();
}
`;
    };

    return (
        <div ref={scope} className="flex w-full h-full bg-[#050505]">
            <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                {!isOpen && (
                    <button
                        onClick={openMenu}
                        className="group w-24 h-24  flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                        <Network className="text-white w-8 h-8 group-hover:scale-125 transition-transform" />
                        <span className="absolute mt-16 text-[10px] uppercase tracking-widest text-[#444] group-hover:text-vanta-accent">Connect</span>
                    </button>
                )}

                {isOpen && (
                    <>
                        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
                        <button onClick={closeMenu} className="absolute top-10 right-10 text-white z-50"><X /></button>
                        <div className="flex flex-col gap-4 text-center z-10">
                            {['NETWORK', 'NODES', 'DATA', 'SERVER'].map((text, i) => (
                                <a key={i} href="#" className="neural-link text-6xl font-thin tracking-[0.2em] text-white hover:text-vanta-accent hover:tracking-[0.3em] transition-all duration-300">
                                    {text}
                                </a>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <Configurator
                title="Synaptic_Web"
                description="Connection Threshold"
                onExport={generateSourceCode}
            >
                <ParamSlider
                    label="Link_Distance"
                    val={config.connectionDist}
                    min={50} max={300} step={10}
                    onChange={(v) => setConfig(prev => ({ ...prev, connectionDist: v }))}
                />
            </Configurator>
        </div>
    );
}
