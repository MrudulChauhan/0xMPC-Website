"use client";

import { useEffect, useRef, useState } from "react";

export default function Navigation() {
    const logoRef = useRef<HTMLAnchorElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "Work", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
        { label: "X ↗", href: "https://x.com/0xMPC", external: true },
        { label: "LinkedIn ↗", href: "https://linkedin.com/in/mrudulchauhan/", external: true },
    ];

    return (
        <>
            <header
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 500,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: isScrolled ? "14px clamp(24px,5vw,80px)" : "22px clamp(24px,5vw,80px)",
                    background: isScrolled ? "rgba(5,5,7,0.85)" : "transparent",
                    backdropFilter: isScrolled ? "blur(20px)" : "none",
                    borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
                    transition: "all 0.4s ease",
                }}
            >
                {/* Logo */}
                <a
                    ref={logoRef}
                    href="/"
                    style={{
                        fontFamily: "var(--font-jetbrains-mono)",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#FFFFFF",
                        letterSpacing: "0.12em",
                        textDecoration: "none",
                        textTransform: "uppercase",
                    }}
                >
                    0xMPC
                </a>

                {/* Desktop Nav */}
                <nav style={{ display: "flex", alignItems: "center", gap: "clamp(20px,3vw,40px)" }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            style={{
                                fontFamily: "var(--font-jetbrains-mono)",
                                fontSize: "11px",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "var(--text-tertiary)",
                                textDecoration: "none",
                                transition: "color 0.2s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    style={{
                        display: "none",
                        flexDirection: "column",
                        gap: "5px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "8px",
                    }}
                    className="md:hidden"
                >
                    {[0, 1, 2].map((i) => (
                        <span key={i} style={{
                            display: "block",
                            width: "22px",
                            height: "1px",
                            background: "#FFFFFF",
                            transition: "all 0.3s ease",
                            transform: menuOpen && i === 0 ? "rotate(45deg) translateY(6px)" : menuOpen && i === 2 ? "rotate(-45deg) translateY(-6px)" : "none",
                            opacity: menuOpen && i === 1 ? 0 : 1,
                        }} />
                    ))}
                </button>
            </header>

            {/* Mobile menu */}
            <div style={{
                position: "fixed",
                inset: 0,
                zIndex: 400,
                background: "rgba(5,5,7,0.97)",
                backdropFilter: "blur(20px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "32px",
                opacity: menuOpen ? 1 : 0,
                pointerEvents: menuOpen ? "auto" : "none",
                transition: "opacity 0.4s ease",
            }}>
                {navLinks.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            fontSize: "clamp(20px,5vw,32px)",
                            letterSpacing: "0.15em",
                            color: "var(--text-secondary)",
                            textDecoration: "none",
                            textTransform: "uppercase",
                        }}
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </>
    );
}
