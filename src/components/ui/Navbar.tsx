"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useGsap } from "@/hooks/useGsap";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
    { name: "Components", href: "/components" },
    { name: "Showcase", href: "/showcase" },
    { name: "Docs", href: "/docs" },
];

export function Navbar() {
    const navRef = useRef<HTMLDivElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useGsap(
        (ctx) => {
            const showAnim = gsap.from(navRef.current, {
                yPercent: -100,
                paused: true,
                duration: 0.2,
                ease: "power2.out", // Custom cubic-bezier can be used here
            }).progress(1);

            ScrollTrigger.create({
                start: "top top",
                end: 99999,
                onUpdate: (self) => {
                    setIsScrolled(self.scroll() > 50);

                    if (self.direction === -1) {
                        showAnim.play();
                    } else {
                        showAnim.reverse();
                    }
                },
            });

            // Link underline animation setup could also go here or in individual Link components
        },
        []
    );

    return (
        <header
            ref={navRef}
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-colors duration-300",
                isScrolled ? "bg-black/50 backdrop-blur-md border-b border-[#1A1A1A]" : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                    vanta/ui
                </Link>

                <nav className="flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative group text-sm font-medium text-[#666666] hover:text-white transition-colors duration-300"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#0070F3] transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                    <button className="text-[#666666] hover:text-white transition-colors">
                        <Search size={18} />
                    </button>
                </nav>
            </div>
        </header>
    );
}
