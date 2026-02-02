"use client";

import React, { useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react';
import { useIsolation } from '@/context/IsolationContext';
import { cn } from '@/lib/utils';
import { MenuGhost } from "@/components/vanta/MenuGhost";
import { MenuOrtho } from "@/components/vanta/MenuOrtho";
import { MenuKinetic } from "@/components/vanta/MenuKinetic";
import { MenuLiquid } from "@/components/vanta/MenuLiquid";
import { MenuMagnetic } from "@/components/vanta/MenuMagnetic";
import { MenuRadial } from "@/components/vanta/MenuRadial";
import { MenuAscii } from "@/components/vanta/MenuAscii";
import { MenuChrono } from "@/components/vanta/MenuChrono";
import { MenuFracture } from "@/components/vanta/MenuFracture";
import { MenuNeural } from "@/components/vanta/MenuNeural";

gsap.registerPlugin(Flip);

const componentRegistry: Record<string, any> = {
    "menu-1": () => <MenuGhost />,
    "menu-2": () => <MenuMagnetic />,
    "menu-3": () => <MenuKinetic />,
    "menu-4": () => <MenuLiquid />,
    "menu-5": () => <MenuOrtho />,
    "menu-6": () => <MenuRadial />,
    "menu-7": () => <MenuAscii />,
    "menu-8": () => <MenuChrono />,
    "menu-9": () => <MenuFracture />,
    "menu-10": () => <MenuNeural />,
};

export function IsolationChamber() {
    const { activeId, closeIsolation, activeElement } = useIsolation();
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    // We need state to defer rendering the full content until AFTER the flip starts?
    // Or rather, Flip works by capturing state, changing layout, then animating.

    // Strategy:
    // 1. When activeId is set, we mount this component fixed full screen.
    // 2. But we want it to "grow" from the grid item.
    // 3. The complex part of Flip with React is unmounting/mounting.
    // Ease of use strategy: The Grid Item *is* the thing that expands.
    // OR: We have a hidden full-screen container. When clicked, we reparent the content?
    // Let's go with the "Shared Layout" illusion.
    // Actually, GSAP Flip is best when you change the state of the DOM.

    // Simpler Approach for "Monolith" vibe:
    // The IsolationChamber is always mounted but hidden/pointer-events-none.
    // When active, it takes over.
    // The transition:
    // 1. Capture state of the Grid Item (or a placeholder in it).
    // 2. Make IsolationChamber visible and position the "content container" to match the Grid Item.
    // 3. Flip to full screen.

    useGSAP(() => {
        if (!activeId || !activeElement || !contentRef.current) return;

        const state = Flip.getState(activeElement);

        // Make visible and final state
        containerRef.current?.classList.remove('invisible', 'opacity-0');
        containerRef.current?.classList.add('visible', 'opacity-100');

        // We want the contentRef to be the thing that "became" the fullscreen view.
        // If we are reparenting, we need Flip.from(state, { targets: contentRef.current })

        // However, reparenting in React is tricky without losing state.
        // Let's simply animate the "Opening" of the chamber from the rect of the clicked element.

        const rect = activeElement.getBoundingClientRect();

        gsap.set(contentRef.current, {
            position: 'absolute',
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            opacity: 0
        });

        // Animate expand
        const tl = gsap.timeline({
            onReverseComplete: () => {
                // Reset visibility on close
                containerRef.current?.classList.add('invisible', 'opacity-0');
                containerRef.current?.classList.remove('visible', 'opacity-100');
            }
        });

        tl.to(contentRef.current, {
            opacity: 1,
            duration: 0.1
        })
            .to(contentRef.current, {
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                duration: 0.6,
                ease: "power3.inOut"
            });

        // Animate inner content reveal

        return () => {
            // Cleanup if needed
            tl.kill();
        };

    }, [activeId, activeElement]);

    if (!activeId) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 bg-black flex invisible opacity-0 transition-none"
        >
            {/* The expanding container */}
            <div ref={contentRef} className="bg-[#050505] w-full h-full relative overflow-hidden flex">

                {/* Close Button */}
                <button
                    onClick={closeIsolation}
                    className="absolute top-6 right-6 z-50 p-2 bg-black/50 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors"
                >
                    <X size={20} />
                </button>

                {/* Render Active Component */}
                <div className="w-full h-full">
                    {componentRegistry[activeId] ? componentRegistry[activeId]() : null}
                </div>

            </div>
        </div>
    );
}
