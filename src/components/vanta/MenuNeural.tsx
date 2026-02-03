"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Configurator, ParamSlider } from "@/components/ui/Configurator";
import { X, Network } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

export function MenuNeural() {
    const scope = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const { config, updateConfig, exportCurrentCode } = useIsolation();

    const { contextSafe } = useGSAP({ scope });

    const toggleMenu = contextSafe((open: boolean) => {
        setIsOpen(open);
        if (open) {
            gsap.fromTo(canvasRef.current, { opacity: 0 }, { opacity: 1, duration: 1 });
            gsap.fromTo(".neural-link", { opacity: 0, y: 20 }, {
                opacity: 1,
                y: 0,
                stagger: config.stagger,
                duration: config.duration,
                delay: 0.5
            });
        } else {
            const tl = gsap.timeline({ onComplete: () => setIsOpen(false) });
            tl.to(".neural-link", { opacity: 0, y: 20, duration: 0.3 });
            tl.to(canvasRef.current, { opacity: 0, duration: 0.5 });
        }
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
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1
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

            const allNodes = [...nodes, { x: mouseX, y: mouseY, vx: 0, vy: 0 }];

            allNodes.forEach((node, i) => {
                if (i < nodeCount) {
                    node.x += node.vx;
                    node.y += node.vy;
                    if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                    if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                }

                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < allNodes.length; j++) {
                    const other = allNodes[j];
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.globalAlpha = 1 - (dist / 150);
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.strokeStyle = (node === allNodes[nodeCount] || other === allNodes[nodeCount]) ? "#0070F3" : "#444";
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
    }, [isOpen]);

    const sourceTemplate = `
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function NeuralNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const canvasRef = useRef(null);
  
  const { contextSafe } = useGSAP({ scope: container });

  const toggle = contextSafe((state) => {
    setIsOpen(state);
    if (state) {
      gsap.fromTo(".link", { opacity: 0, y: 20 }, { 
        opacity: 1, y: 0, stagger: {{STAGGER}}, duration: {{DURATION}}, delay: 0.5 
      });
    }
  });

  // Canvas Logic would go here... (Omitted for brevity in this template)

  return (
    <div ref={container} className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
      <button onClick={() => toggle(!isOpen)} className="fixed top-10 right-10 z-50 text-white">
        {isOpen ? "CLOSE" : "MENU"}
      </button>
      <div className="flex flex-col gap-4 text-center">
        {["NETWORK", "NODES", "DATA"].map(item => (
          <a key={item} className="link block text-6xl font-thin tracking-widest text-white hover:text-vanta-accent transition-all cursor-pointer">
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
                        className="group w-24 h-24  flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                        <Network className="text-white w-8 h-8 group-hover:scale-125 transition-transform" />
                        <span className="absolute mt-16 text-[10px] uppercase tracking-widest text-[#444] group-hover:text-vanta-accent">Connect</span>
                    </button>
                )}

                {isOpen && (
                    <>
                        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
                        <button onClick={() => toggleMenu(false)} className="absolute top-10 right-10 text-white z-50"><X /></button>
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
                onExport={() => exportCurrentCode("Neural_Web", sourceTemplate)}
            >
                <ParamSlider label="Stagger" val={config.stagger} min={0} max={0.2} step={0.01} onChange={(v) => updateConfig({ stagger: v })} />
                <ParamSlider label="Duration" val={config.duration} min={0.3} max={2} step={0.1} onChange={(v) => updateConfig({ duration: v })} />
                <ParamSlider label="Skew" val={config.skew} min={0} max={45} step={1} onChange={(v) => updateConfig({ skew: v })} />
            </Configurator>
        </div>
    );
}
