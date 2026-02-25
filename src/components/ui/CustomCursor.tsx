"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorOuterRef = useRef<HTMLDivElement>(null);
    const cursorInnerRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [hoverText, setHoverText] = useState("");

    useEffect(() => {
        // Only initialize on desktop
        if (window.innerWidth <= 768) return;

        const cursorOuter = cursorOuterRef.current;
        const cursorInner = cursorInnerRef.current;
        if (!cursorOuter || !cursorInner) return;

        // Set initial position
        gsap.set(cursorOuter, { xPercent: -50, yPercent: -50 });
        gsap.set(cursorInner, { xPercent: -50, yPercent: -50 });

        const xSetterOuter = gsap.quickSetter(cursorOuter, "x", "px");
        const ySetterOuter = gsap.quickSetter(cursorOuter, "y", "px");
        const xSetterInner = gsap.quickSetter(cursorInner, "x", "px");
        const ySetterInner = gsap.quickSetter(cursorInner, "y", "px");

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        const posOuter = { x: mouseX, y: mouseY };
        const posInner = { x: mouseX, y: mouseY };

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("mousemove", onMouseMove);

        gsap.ticker.add(() => {
            const dt = 1.0 - Math.pow(1.0 - 0.15, gsap.ticker.deltaRatio());

            // Lerp for outer ring (slower)
            posOuter.x += (mouseX - posOuter.x) * 0.15;
            posOuter.y += (mouseY - posOuter.y) * 0.15;
            xSetterOuter(posOuter.x);
            ySetterOuter(posOuter.y);

            // Lerp for inner ring (faster)
            posInner.x += (mouseX - posInner.x) * 0.3;
            posInner.y += (mouseY - posInner.y) * 0.3;
            xSetterInner(posInner.x);
            ySetterInner(posInner.y);
        });

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
                setIsHovering(true);
            }
        };

        const handleMouseOut = () => {
            setIsHovering(false);
        };

        document.addEventListener("mouseover", handleMouseOver);
        document.addEventListener("mouseout", handleMouseOut);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseover", handleMouseOver);
            document.removeEventListener("mouseout", handleMouseOut);
        };
    }, []);

    return (
        <>
            <div
                ref={cursorOuterRef}
                className={`pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full border border-[var(--accent-primary)] transition-all duration-300 ease-out will-change-transform ${isHovering ? "h-[60px] w-[60px] bg-[rgba(108,92,231,0.1)] backdrop-blur-sm" : "h-[40px] w-[40px] bg-transparent"
                    }`}
            >
                {hoverText && (
                    <span className="text-[10px] font-bold text-white tracking-widest uppercase">
                        {hoverText}
                    </span>
                )}
            </div>
            <div
                ref={cursorInnerRef}
                className={`pointer-events-none fixed top-0 left-0 z-[10000] rounded-full bg-[var(--text-primary)] transition-all duration-300 ease-out will-change-transform ${isHovering ? "h-0 w-0 opacity-0" : "h-[8px] w-[8px] opacity-100"
                    }`}
            />
        </>
    );
}
