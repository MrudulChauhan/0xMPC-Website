"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Quote() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".quote-line",
                { y: "110%", opacity: 0 },
                {
                    y: "0%",
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const lines = [
        `"I don't build products from`,
        "documentation. I build them from",
        "the solver's mempool, the user's",
        `frustration, and the protocol's`,
        `attack surface."`,
    ];

    return (
        <section
            ref={sectionRef}
            className="relative flex flex-col items-center justify-center text-center px-6 py-[clamp(100px,15vh,200px)] bg-[var(--bg-primary)]"
        >
            {/* Background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="h-[600px] w-[600px] rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(108,92,231,0.06) 0%, transparent 70%)",
                    }}
                />
            </div>

            {/* Decorative quote marks */}
            <div
                className="absolute top-[clamp(60px,8vh,120px)] left-[clamp(24px,8vw,160px)] text-[var(--accent-primary)] select-none pointer-events-none leading-none"
                style={{ fontSize: "clamp(60px, 8vw, 120px)", fontFamily: "var(--font-neue-montreal)", opacity: 0.3 }}
            >
                &ldquo;
            </div>

            <div className="relative z-10 max-w-[900px] mx-auto">
                <h2
                    className="text-[var(--text-primary)] font-medium leading-[1.3] tracking-[-0.01em]"
                    style={{ fontSize: "clamp(22px, 3.5vw, 48px)", fontFamily: "var(--font-neue-montreal)" }}
                >
                    {lines.map((line, i) => (
                        <div key={i} className="overflow-hidden">
                            <span className="quote-line block">{line}</span>
                        </div>
                    ))}
                </h2>

                <p
                    className="mt-8 text-[var(--text-tertiary)] tracking-[0.15em] text-[13px] uppercase"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                    — MRUDUL CHAUHAN
                </p>
            </div>

            <div
                className="absolute bottom-[clamp(60px,8vh,120px)] right-[clamp(24px,8vw,160px)] text-[var(--accent-primary)] select-none pointer-events-none leading-none"
                style={{ fontSize: "clamp(60px, 8vw, 120px)", fontFamily: "var(--font-neue-montreal)", opacity: 0.3 }}
            >
                &rdquo;
            </div>
        </section>
    );
}
