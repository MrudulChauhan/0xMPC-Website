"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PreloaderProps {
    onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const circleRef = useRef<SVGCircleElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const percentRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const circumference = 2 * Math.PI * 40; // r=40
            if (circleRef.current) {
                circleRef.current.style.strokeDasharray = `${circumference}`;
                circleRef.current.style.strokeDashoffset = `${circumference}`;
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    // Exit animation — fade out
                    gsap.to(containerRef.current, {
                        opacity: 0,
                        duration: 0.8,
                        ease: "power2.inOut",
                        onComplete,
                    });
                },
            });

            // Animate circle fill
            tl.to(circleRef.current, {
                strokeDashoffset: 0,
                duration: 2.4,
                ease: "power2.inOut",
            }, 0);

            // Animate percent counter
            tl.to({ val: 0 }, {
                val: 100,
                duration: 2.4,
                ease: "power2.inOut",
                onUpdate: function () {
                    if (percentRef.current) {
                        percentRef.current.textContent = `${Math.round(this.targets()[0].val)}`;
                    }
                },
            }, 0);

            // Hold briefly then exit
            tl.to({}, { duration: 0.3 });

            // Fade logo text out
            tl.to(textRef.current, { opacity: 0, y: -10, duration: 0.4, ease: "power2.in" }, "-=0.2");
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "#04060C",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 9999,
                gap: "32px",
            }}
        >
            {/* Circular progress ring */}
            <div style={{ position: "relative", width: "96px", height: "96px" }}>
                <svg
                    viewBox="0 0 96 96"
                    style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}
                >
                    {/* Background ring */}
                    <circle
                        cx="48" cy="48" r="40"
                        fill="none"
                        stroke="rgba(108,92,231,0.12)"
                        strokeWidth="1.5"
                    />
                    {/* Progress ring */}
                    <circle
                        ref={circleRef}
                        cx="48" cy="48" r="40"
                        fill="none"
                        stroke="url(#progressGrad)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    <defs>
                        <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FF6B1A" />
                            <stop offset="100%" stopColor="#FFFFFF" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Percent inside ring */}
                <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: "14px",
                    color: "#F0F2F5",
                    letterSpacing: "0.05em",
                }}>
                    <span ref={percentRef}>0</span>
                </div>
            </div>

            {/* Logo + tagline */}
            <div ref={textRef} style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#F0F2F5",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                }}>
                    0xMPC
                </span>
                <span style={{
                    fontFamily: "var(--font-general-sans)",
                    fontSize: "12px",
                    color: "#4A5568",
                    letterSpacing: "0.08em",
                }}>
                    Building intent infrastructure
                </span>
            </div>
        </div>
    );
}
