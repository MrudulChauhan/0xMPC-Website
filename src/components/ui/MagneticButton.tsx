"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "secondary";
}

export default function MagneticButton({
    children,
    className = "",
    href,
    onClick,
    variant = "primary",
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const button = buttonRef.current;
        if (!button) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            const distance = Math.sqrt(dx * dx + dy * dy);
            const threshold = 80;

            if (distance < threshold) {
                gsap.to(button, {
                    x: dx * 0.4,
                    y: dy * 0.4,
                    duration: 0.3,
                    ease: "power2.out",
                });
            }
        };

        const handleMouseLeave = () => {
            gsap.to(button, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.3)",
            });
        };

        const parent = button.parentElement;
        if (parent) {
            parent.addEventListener("mousemove", handleMouseMove);
            parent.addEventListener("mouseleave", handleMouseLeave);
        }

        return () => {
            if (parent) {
                parent.removeEventListener("mousemove", handleMouseMove);
                parent.removeEventListener("mouseleave", handleMouseLeave);
            }
        };
    }, []);

    const baseClasses =
        variant === "primary"
            ? "bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hot)] shadow-[0_0_40px_rgba(255,107,26,0.3)] hover:shadow-[0_0_60px_rgba(255,107,26,0.5)]"
            : "bg-transparent border border-[rgba(255,255,255,0.12)] text-[var(--text-secondary)] hover:border-[rgba(255,255,255,0.3)] hover:text-[var(--text-primary)]";

    const sharedClasses = `
    inline-flex items-center justify-center gap-2 rounded-full 
    px-7 py-4 text-[12px] tracking-[0.1em] uppercase 
    font-medium transition-all duration-300 select-none
    ${baseClasses} ${className}
  `;

    const content = (
        <div ref={buttonRef} className="inline-block will-change-transform">
            {href ? (
                <a href={href} className={sharedClasses} onClick={onClick}
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    {children}
                </a>
            ) : (
                <button className={sharedClasses} onClick={onClick}
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    {children}
                </button>
            )}
        </div>
    );

    return <div className="inline-block relative">{content}</div>;
}
