"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Github, Twitter, Linkedin, ArrowUpRight } from "lucide-react";
import { useIsolation } from "@/context/IsolationContext";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { openIsolation } = useIsolation();

  useGSAP(() => {
    // Hero Entrance
    gsap.from(".hero-char", {
      y: 140,
      opacity: 0,
      stagger: 0.05,
      duration: 1.2,
      ease: "power4.out",
    });

    // Magnetic Star Section Logic
    const starSection = document.querySelector(".star-box");
    starSection?.addEventListener("mousemove", (e: any) => {
      const r = starSection.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(".star-content", { x: x * 0.1, y: y * 0.1, duration: 0.5 });
    });
    starSection?.addEventListener("mouseleave", () => {
      gsap.to(".star-content", { x: 0, y: 0, duration: 0.5 });
    });

  }, { scope: container });

  const gridItems = [
    { id: 'menu-1', title: 'GLITCH_MASK', tech: 'SVG_NOISE', number: '//01', span: 'md:col-span-4' },
    { id: 'menu-2', title: 'MAGNETIC_RIBBON', tech: 'LERP_PHYSICS', number: '//02', span: 'md:col-span-4' },
    { id: 'menu-3', title: 'KINETIC_STAGGER', tech: 'GSAP_SKEW', number: '//03', span: 'md:col-span-4' },
    { id: 'menu-4', title: 'LIQUID_GOO', tech: 'FE_MATRIX', number: '//04', span: 'md:col-span-8' },
    { id: 'menu-5', title: '3D_ORTHO', tech: 'CSS_PROPS', number: '//05', span: 'md:col-span-4' },
    { id: 'menu-6', title: 'RADIAL_PANIC', tech: 'VECTOR_FORCE', number: '//06', span: 'md:col-span-4' },
    { id: 'menu-7', title: 'ASCII_DISTORT', tech: 'CHAR_SHUFFLE', number: '//07', span: 'md:col-span-8' },
    { id: 'menu-8', title: 'CHRONO_BLUR', tech: 'MOTION_TRAIL', number: '//08', span: 'md:col-span-4' },
    { id: 'menu-9', title: 'FRACTURE_SLIDE', tech: 'CLIP_PATH', number: '//09', span: 'md:col-span-4' },
    { id: 'menu-10', title: 'NEURAL_WEB', tech: 'CANVAS_2D', number: '//10', span: 'md:col-span-4' },
  ];

  return (
    <main ref={container} className="bg-[#050505] text-white selection:bg-white selection:text-black">

      {/* HERO */}
      <section className="h-screen flex flex-col items-center justify-center">
        <h1 className="flex text-7xl md:text-[14rem] font-black tracking-tighter italic">
          {["V", "A", "N", "T", "A"].map((c, i) => (
            <span key={i} className="hero-char inline-block">{c}</span>
          ))}
        </h1>
        <p className="text-[10px] tracking-[0.8em] uppercase text-white/30 mt-4">
          Digital Specimen Gallery
        </p>
      </section>

      {/* 12-COLUMN BENTO GRID */}
      <section className="px-6 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[280px]">
          {gridItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openIsolation(item.id, null as any)}
              className={`specimen group relative border border-white/5 bg-[#0a0a0a] p-8 flex flex-col justify-between overflow-hidden hover:border-white/20 transition-all duration-500 ${item.span}`}
            >
              <div className="flex justify-between items-start relative z-10">
                <span className="font-mono text-[10px] text-white/40 tracking-widest">{item.number}</span>
                <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-light tracking-tighter group-hover:italic transition-all uppercase">
                  {item.title}
                </h2>
                <p className="text-[9px] tracking-[0.3em] text-white/20 mt-2 font-mono">{item.tech}</p>
              </div>

              {/* Decorative Background Element */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* STAR THE REPO - HIGH IMPACT */}
      <section className="py-60 px-6">
        <a
          href="https://github.com/Dhruvdesai793/vanta"
          target="_blank"
          className="star-box group relative block max-w-5xl mx-auto border border-white/10 p-16 md:p-32 text-center overflow-hidden transition-colors hover:border-white/40"
        >
          <div className="star-content relative z-10 flex flex-col items-center">
            <div className="relative mb-12">
              <Star className="w-20 h-20 text-white group-hover:rotate-[144deg] transition-transform duration-1000 ease-out" />
              <div className="absolute inset-0 bg-white/20 blur-3xl scale-0 group-hover:scale-150 transition-transform duration-1000" />
            </div>
            <h3 className="text-5xl md:text-8xl font-light tracking-tighter leading-none italic mb-8">
              Contribute to <br /> the Void
            </h3>
            <div className="inline-flex items-center gap-3 px-8 py-3 bg-white text-black text-[11px] font-bold tracking-[0.2em] uppercase rounded-full hover:scale-105 transition-transform">
              <Github className="w-4 h-4" />
              Star on GitHub
            </div>
          </div>
          {/* Noise Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </a>
      </section>

      {/* SOCIAL DOCK */}
      <footer className="py-24 flex flex-col items-center gap-12 border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.02]">
        <div className="flex items-center gap-2 bg-white/[0.03] p-2 rounded-2xl border border-white/10 backdrop-blur-2xl">
          {[
            { Icon: Github, href: "https://github.com/Dhruvdesai793", label: "Github" },
            { Icon: Twitter, href: "https://x.com/Noctravellian", label: "X" },
            { Icon: Linkedin, href: "https://www.linkedin.com/in/dhruv-desai-b0779b370/", label: "LinkedIn" },
          ].map((soc, i) => (
            <a
              key={i}
              href={soc.href}
              target="_blank"
              className="group relative p-4 hover:bg-white hover:text-black rounded-xl transition-all duration-300"
              title={soc.label}
            >
              <soc.Icon className="w-5 h-5" />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {soc.label}
              </span>
            </a>
          ))}
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-[10px] tracking-[0.6em] text-white/20 uppercase font-mono">
            Vanta UI Framework © 2026
          </div>
          <div className="text-[9px] tracking-[0.3em] text-white/10 uppercase">
            Crafted by Dhruv Desai
          </div>
        </div>
      </footer>

    </main>
  );
}