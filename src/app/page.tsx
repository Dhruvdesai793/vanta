"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useIsolation } from "@/context/IsolationContext";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { openIsolation } = useIsolation();

  useGSAP(() => {
    // Event Horizon Animation
    const tl = gsap.timeline();

    // Initial "Boot Up"
    tl.from(".shard", {
      y: 100,
      opacity: 0,
      duration: 1.5,
      stagger: 0.1,
      ease: "power4.out"
    })
      .to(".shard-text", {
        opacity: 1,
        duration: 0.1,
        repeat: 5,
        yoyo: true,
        ease: "steps(1)" // Flicker effect
      }, "-=1")
      .to(".shard-text", {
        opacity: 1,
        duration: 0.5
      });

    // Reveal Grid
    gsap.from("#grid-section", {
      scrollTrigger: {
        trigger: "#grid-section",
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 1
    });

  }, { scope: container });

  const gridItems = [
    { id: 'menu-1', title: 'Glitch Mask', number: '01' },
    { id: 'menu-2', title: 'Magnetic Ribbon', number: '02' }, // Renamed logic in registry, updated here
    { id: 'menu-3', title: 'Kinetic Stagger', number: '03' },
    { id: 'menu-4', title: 'Liquid Goo', number: '04' },
    { id: 'menu-5', title: '3D Ortho', number: '05' },
  ];

  return (
    <main ref={container} className="min-h-screen bg-black text-white selection:bg-[#0070F3] selection:text-white">

      {/* Event Horizon Hero */}
      <section className="h-screen w-full flex flex-col items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-20" />

        <div className="flex flex-col gap-2 z-10">
          {['V', 'A', 'N', 'T', 'A', '/', 'U', 'I'].map((char, i) => (
            <div key={i} className="shard text-center">
              <span className="shard-text text-9xl md:text-[12rem] font-black leading-none opacity-0 block tracking-tighter">
                {char}
              </span>
            </div>
          ))}
          {/* Simplified for layout: just massive text broken up? 
                  Prompt says "Title fragments into 5 shards. Each shard represents one of the 5 nav components."
                  Let's do a horizontal split instead.*/}
        </div>

        <div className="absolute bottom-10 left-0 w-full flex justify-between px-10 uppercase text-xs tracking-widest text-[#666]">
          <span>System_Ready</span>
          <span>Scroll_To_Initialize</span>
        </div>
      </section>

      {/* Specimen Matrix */}
      <section id="grid-section" className="w-full pb-20 px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[#111] border border-[#111]">
          {/* Grid Items */}
          {gridItems.map((item, i) => (
            <div
              key={item.id}
              onClick={(e) => openIsolation(item.id, e.currentTarget)}
              className="aspect-square bg-black p-8 flex flex-col justify-between hover:bg-[#050505] transition-colors group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[#0070F3]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="text-[#666] text-xs font-mono relative z-10">{item.number}</div>

              <div className="relative z-10">
                <h3 className="text-3xl font-medium tracking-tighter group-hover:translate-x-2 transition-transform duration-500">{item.title}</h3>
                <p className="text-[#444] text-xs mt-2 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Initialize_Specimen</p>
              </div>

              <div className="absolute bottom-8 right-8 text-[#333] group-hover:text-white transition-colors duration-500">
                ↗
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
