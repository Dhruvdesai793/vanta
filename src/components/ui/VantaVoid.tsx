"use client";

import { useGsap } from "@/hooks/useGsap";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function VantaVoid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useGsap(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles: Particle[] = [];
        const particleCount = 150; // Increased density for "Glitch" feel

        let scrollSpeed = 0;

        ScrollTrigger.create({
            onUpdate: (self) => {
                scrollSpeed = self.getVelocity() / 1000; // Normalize
            }
        });

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            alpha: number;
            baseVy: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.2;
                this.baseVy = (Math.random() - 0.5) * 0.2;
                this.vy = this.baseVy;
                this.size = Math.random() * 1.5;
                this.alpha = Math.random() * 0.3 + 0.05;
            }

            update() {
                // Apply scroll speed to vertical velocity (the "suck" effect)
                this.vy = this.baseVy + (scrollSpeed * 0.5);

                this.x += this.vx;
                this.y += this.vy;

                // Warp around screen
                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }

            draw() {
                if (!ctx) return;
                // Glitch effect: Stretch particles based on velocity
                const stretch = Math.abs(this.vy) * 2;

                ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
                ctx.beginPath();
                ctx.ellipse(this.x, this.y, this.size, this.size + stretch, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const render = () => {
            if (!ctx) return;
            // Trail effect for "Void" feel
            ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
            ctx.fillRect(0, 0, width, height);

            // ctx.clearRect(0, 0, width, height); // Alternative: Clear

            particles.forEach((p) => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(render);
        };

        render();

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
        />
    );
}
