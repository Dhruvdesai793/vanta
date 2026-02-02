"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function CustomCursor() {
    const cursor = useRef<HTMLDivElement>(null);
    const follower = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    useGSAP(() => {
        const xTo = gsap.quickTo(cursor.current, "x", { duration: 0.1, ease: "power3" });
        const yTo = gsap.quickTo(cursor.current, "y", { duration: 0.1, ease: "power3" });
        const xToFollow = gsap.quickTo(follower.current, "x", { duration: 0.3, ease: "power3" });
        const yToFollow = gsap.quickTo(follower.current, "y", { duration: 0.3, ease: "power3" });

        window.addEventListener("mousemove", (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            xToFollow(e.clientX);
            yToFollow(e.clientY);
        });

        // Link hover detection
        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        document.querySelectorAll("a, button, .cursor-pointer").forEach(el => {
            el.addEventListener("mouseenter", handleMouseEnter);
            el.addEventListener("mouseleave", handleMouseLeave);
        });

        return () => {
            document.querySelectorAll("a, button, .cursor-pointer").forEach(el => {
                el.removeEventListener("mouseenter", handleMouseEnter);
                el.removeEventListener("mouseleave", handleMouseLeave);
            });
        };

    }, []);

    useGSAP(() => {
        if (isHovering) {
            gsap.to(follower.current, { scale: 3, opacity: 0.3, duration: 0.3 });
            gsap.to(cursor.current, { scale: 0.5, duration: 0.3 });
        } else {
            gsap.to(follower.current, { scale: 1, opacity: 0.5, duration: 0.3 });
            gsap.to(cursor.current, { scale: 1, duration: 0.3 });
        }
    }, [isHovering]);

    return (
        <>
            <div ref={cursor} className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full z-[100] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2" />
            <div ref={follower} className="fixed top-0 left-0 w-8 h-8 border border-white rounded-full z-[99] pointer-events-none mix-blend-difference -translate-x-1/2 -translate-y-1/2" />
        </>
    );
}
