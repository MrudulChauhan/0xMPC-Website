"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const subRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 3.0 });
            tl.fromTo(
                ".hero-line",
                { y: "105%", opacity: 0 },
                { y: "0%", opacity: 1, stagger: 0.08, duration: 0.9, ease: "power3.out" }
            )
                .fromTo(subRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.4")
                .fromTo(ctaRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.35")
                .fromTo([badgeRef.current, scrollHintRef.current], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.08 }, "-=0.2");

            gsap.to(".scroll-dot", { y: 18, repeat: -1, yoyo: true, duration: 1.0, ease: "power1.inOut", delay: 4.0 });

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                onLeave: () => gsap.to(scrollHintRef.current, { opacity: 0, duration: 0.3 }),
                onEnterBack: () => gsap.to(scrollHintRef.current, { opacity: 1, duration: 0.3 }),
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative",
                minHeight: "100svh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "100px clamp(24px,5vw,80px) 80px",
            }}
        >
            <div style={{ maxWidth: "1440px", margin: "0 auto", width: "100%" }}>
                {/* Eyebrow label */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "clamp(16px,2.5vh,28px)",
                }}>
                    <span style={{ width: "24px", height: "1px", background: "var(--accent-primary)" }} />
                    <span style={{
                        fontFamily: "var(--font-jetbrains-mono)",
                        fontSize: "11px",
                        color: "var(--text-tertiary)",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                    }}>
                        DeFi Product & Growth
                    </span>
                </div>

                {/* Main headline */}
                <div style={{ maxWidth: "min(52vw, 680px)", overflow: "hidden" }}>
                    <h1 style={{
                        fontFamily: "var(--font-neue-montreal)",
                        fontSize: "clamp(34px,5.2vw,84px)",
                        fontWeight: 700,
                        lineHeight: 1.0,
                        letterSpacing: "-0.035em",
                        textTransform: "uppercase",
                        color: "#FFFFFF",
                    }}>
                        <div style={{ overflow: "hidden" }}>
                            <span className="hero-line" style={{ display: "block" }}>ARCHITECTING</span>
                        </div>
                        <div style={{ overflow: "hidden" }}>
                            <span className="hero-line text-gradient-hero" style={{ display: "block" }}>
                                DEFI&apos;S SETTLEMENT
                            </span>
                        </div>
                        <div style={{ overflow: "hidden" }}>
                            <span className="hero-line" style={{ display: "block" }}>INFRASTRUCTURE</span>
                        </div>
                    </h1>
                </div>

                {/* Sub-headline */}
                <p
                    ref={subRef}
                    style={{
                        fontFamily: "var(--font-general-sans)",
                        fontSize: "clamp(13px,0.95vw,16px)",
                        color: "#666666",
                        lineHeight: 1.8,
                        maxWidth: "400px",
                        marginTop: "clamp(14px,2vh,22px)",
                    }}
                >
                    Product & Growth Leader —{" "}
                    <span style={{ color: "var(--accent-primary)", fontFamily: "var(--font-jetbrains-mono)", fontSize: "inherit" }}>$14B+</span>{" "}
                    in DeFi settlements shipped.{" "}
                    <span style={{ color: "var(--accent-primary)", fontFamily: "var(--font-jetbrains-mono)", fontSize: "inherit" }}>80K+</span>{" "}
                    users scaled. Building{" "}
                    <span style={{ color: "#FFFFFF", fontFamily: "var(--font-jetbrains-mono)", fontSize: "inherit" }}>ORBT Protocol</span>.
                </p>

                {/* CTAs */}
                <div
                    ref={ctaRef}
                    style={{ display: "flex", gap: "14px", marginTop: "clamp(20px,3vh,34px)", flexWrap: "wrap" }}
                >
                    <MagneticButton href="https://t.me/mrudulchauhan" variant="primary">
                        LET&apos;S BUILD TOGETHER
                    </MagneticButton>
                    <MagneticButton href="#work" variant="secondary">
                        VIEW MY WORK ↓
                    </MagneticButton>
                </div>
            </div>

            {/* Bottom-left — Location */}
            <div ref={badgeRef} style={{
                position: "absolute",
                bottom: "clamp(20px,3vh,36px)",
                left: "clamp(24px,5vw,80px)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "10px",
                color: "var(--text-tertiary)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
            }}>
                <span style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--accent-primary)",
                    display: "inline-block",
                    boxShadow: "0 0 8px rgba(255,107,26,0.6)",
                    animation: "pulse 2s ease infinite",
                }} />
                Dubai, UAE
            </div>

            {/* Bottom-center — Scroll indicator */}
            <div ref={scrollHintRef} style={{
                position: "absolute",
                bottom: "clamp(20px,3vh,36px)",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
            }}>
                <div style={{ position: "relative", width: "1px", height: "36px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                    <div className="scroll-dot" style={{ position: "absolute", top: 0, width: "1px", height: "10px", background: "var(--accent-primary)" }} />
                </div>
                <span style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: "9px", color: "var(--text-tertiary)", letterSpacing: "0.2em", textTransform: "uppercase" }}>SCROLL</span>
            </div>

            {/* Bottom-right — Counter */}
            <div style={{
                position: "absolute",
                bottom: "clamp(20px,3vh,36px)",
                right: "clamp(24px,5vw,80px)",
                fontFamily: "var(--font-jetbrains-mono)",
                fontSize: "10px",
                color: "var(--text-tertiary)",
                letterSpacing: "0.1em",
            }}>
                01 / 05 HERO
            </div>
        </section>
    );
}
