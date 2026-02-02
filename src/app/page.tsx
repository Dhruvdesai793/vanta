// src/app/page.tsx
"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useIsolation } from "@/context/IsolationContext";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Twitter, Linkedin, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { openIsolation } = useIsolation();

  useGSAP(() => {
    // 1. Event Horizon Physics Shatter
    const shards = gsap.utils.toArray<HTMLElement>(".shard");
    gsap.set(shards, { transformPerspective: 1000 });

    const heroTl = gsap.timeline();
    heroTl.from(shards, {
      z: -1500,
      opacity: 0,
      rotationX: () => gsap.utils.random(-90, 90),
      rotationY: () => gsap.utils.random(-90, 90),
      stagger: { each: 0.05, from: "center" },
      duration: 2,
      ease: "expo.out"
    })
      .to(".shard-text", {
        textShadow: "0 0 20px rgba(0, 112, 243, 0.8)",
        duration: 0.1,
        repeat: 10,
        yoyo: true,
        ease: "none"
      }, "-=1");

    // 2. High-Density Grid Entrance
    gsap.from(".matrix-card", {
      scrollTrigger: {
        trigger: "#grid-section",
        start: "top 70%",
      },
      scale: 0.9,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
      ease: "expo.out"
    });
  }, { scope: container });

  const gridItems = [
    { id: 'menu-1', title: 'GLITCH_MASK', tech: 'SVG_NOISE', number: '//01', colSpan: '' },
    { id: 'menu-2', title: 'MAGNETIC_RIBBON', tech: 'LERP_PHYSICS', number: '//02', colSpan: '' },
    { id: 'menu-3', title: 'KINETIC_STAGGER', tech: 'GSAP_SKEW', number: '//03', colSpan: 'md:col-span-2' }, // Wide
    { id: 'menu-4', title: 'LIQUID_GOO', tech: 'FE_MATRIX', number: '//04', colSpan: '' },
    { id: 'menu-5', title: '3D_ORTHO', tech: 'CSS_PROPS', number: '//05', colSpan: '' },
    { id: 'menu-6', title: 'RADIAL_PANIC', tech: 'VECTOR_FORCE', number: '//06', colSpan: '' },
    { id: 'menu-7', title: 'ASCII_DISTORT', tech: 'CHAR_SHUFFLE', number: '//07', colSpan: 'md:col-span-2' }, // Wide
    { id: 'menu-8', title: 'CHRONO_BLUR', tech: 'MOTION_TRAIL', number: '//08', colSpan: '' },
    { id: 'menu-9', title: 'FRACTURE_SLIDE', tech: 'CLIP_PATH', number: '//09', colSpan: '' },
    { id: 'menu-10', title: 'NEURAL_WEB', tech: 'CANVAS_2D', number: '//10', colSpan: 'md:col-span-2' }, // Wide
  ];

  return (
    <main ref={container} className="bg-black text-white vanta-noise">

      {/* 1. HERO SECTION */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
        <div className="flex flex-wrap justify-center max-w-4xl px-10 gap-x-4 md:gap-x-8">
          {['V', 'A', 'N', 'T', 'A', '/', 'U', 'I'].map((char, i) => (
            <div key={i} className="shard">
              <span className="shard-text text-8xl md:text-[14rem] font-black tracking-tighter opacity-100 block">
                {char}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute bottom-12 flex flex-col items-center gap-4 text-[10px] tracking-[0.5em] text-[#444] uppercase">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#444]" />
          <span>Initialize_Sequence</span>
        </div>
      </section>

      {/* 2. SPECIMEN MATRIX (The Sexy Grid) */}
      <section id="grid-section" className="w-full border-t border-[#111]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#111]">
          {gridItems.map((item) => (
            <div
              key={item.id}
              onClick={(e) => openIsolation(item.id, e.currentTarget)}
              className={`matrix-card bg-black p-12 flex flex-col justify-between group cursor-none relative overflow-hidden h-96 ${item.colSpan}`}
            >
              {/* Scanline Effect */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-vanta-accent/20 -translate-y-full group-hover:animate-scanline" />

              <div className="flex justify-between items-start z-10">
                <span className="text-vanta-accent font-mono text-[10px]">{item.number}</span>
                <span className="text-[#333] text-[9px] font-mono group-hover:text-vanta-accent transition-colors">
                  {item.tech}
                </span>
              </div>

              <div className="z-10">
                <h3 className="text-5xl font-light tracking-tighter group-hover:skew-x-[-12deg] transition-transform duration-500 uppercase">
                  {item.title}
                </h3>
              </div>

              <div className="flex justify-between items-end z-10">
                <div className="text-[10px] text-[#444] uppercase tracking-widest">Specimen_Type: Overlay</div>
                <div className="text-2xl group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 text-vanta-accent">↗</div>
              </div>
            </div>
          ))}

          {/* GitHub CTA Grid Item */}
          <a
            href="https://github.com/Dhruvdesai793/vanta"
            target="_blank"
            className="matrix-card aspect-square bg-vanta-accent p-12 flex flex-col justify-center items-center group text-black text-center gap-6"
          >
            <Star className="w-12 h-12 animate-pulse" />
            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">
              Support the <br /> Void_System
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1">
              Star_Repo_On_Github
            </p>
          </a>
        </div>
      </section>

      {/* 3. FOOTER SOCIALS */}
      <footer className="p-10 flex flex-col md:flex-row justify-between items-center border-t border-[#111] gap-8 bg-[#050505]">
        <div className="flex gap-8">
          <SocialLink href="https://github.com/Dhruvdesai793" icon={<Github size={18} />} label="Github" />
          <SocialLink href="#" icon={<Twitter size={18} />} label="X_Profile" />
          <SocialLink href="#" icon={<Linkedin size={18} />} label="LinkedIn" />
        </div>
        <div className="text-[10px] text-[#444] font-mono uppercase tracking-[0.2em]">
          &copy; 2025 // Created_By_Dhruv_Desai
        </div>
      </footer>
    </main>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <a href={href} target="_blank" className="flex items-center gap-2 text-[#666] hover:text-white transition-colors group">
      {icon}
      <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">
        {label}
      </span>
    </a>
  );
}