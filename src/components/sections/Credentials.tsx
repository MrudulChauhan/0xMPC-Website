"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const certifications = [
    { name: "Product Management Principles", issuer: "Insurjo", year: "2023" },
    { name: "Becoming a Product Manager", issuer: "LinkedIn Learning", year: "2022" },
    { name: "Content Marketing Certification", issuer: "HubSpot Academy", year: "2021" },
    { name: "Introduction to Derivatives", issuer: "CFI", year: "2023" },
];

const education = {
    school: "Government Engineering College, Gandhinagar",
    degree: "Bachelor of Technology — Information Technology",
    period: "2014 — 2018",
    gpa: "CGPA 8.1 / 10",
};

export default function Credentials() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".cred-content",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative",
                padding: "clamp(80px,10vh,160px) clamp(24px,5vw,80px)",
                background: "rgba(5,5,7,0.92)",
                borderTop: "1px solid var(--border-subtle)",
            }}
        >
            <div className="cred-content" style={{ maxWidth: "1100px", margin: "0 auto" }}>
                {/* Label */}
                <div className="section-label" style={{ marginBottom: "clamp(48px,6vh,80px)" }}>
                    <span style={{ color: "var(--accent-primary)" }}>// CREDENTIALS</span>
                </div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "clamp(40px,6vw,100px)",
                    alignItems: "start",
                }}>
                    {/* Education */}
                    <div>
                        <span style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            fontSize: "10px",
                            letterSpacing: "0.18em",
                            color: "var(--text-tertiary)",
                            textTransform: "uppercase",
                            display: "block",
                            marginBottom: "28px",
                        }}>
                            Education
                        </span>

                        <div style={{
                            padding: "clamp(24px,3vw,36px)",
                            background: "var(--bg-card)",
                            borderRadius: "16px",
                            border: "1px solid var(--border-subtle)",
                        }}>
                            {/* School */}
                            <h3 style={{
                                fontFamily: "var(--font-neue-montreal)",
                                fontSize: "clamp(16px,1.6vw,22px)",
                                fontWeight: 600,
                                color: "var(--text-primary)",
                                marginBottom: "10px",
                                lineHeight: 1.3,
                            }}>
                                {education.school}
                            </h3>

                            {/* Degree */}
                            <p style={{
                                fontFamily: "var(--font-general-sans)",
                                fontSize: "14px",
                                color: "var(--text-secondary)",
                                marginBottom: "20px",
                                lineHeight: 1.6,
                            }}>
                                {education.degree}
                            </p>

                            {/* Period & GPA */}
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "16px",
                                paddingTop: "20px",
                                borderTop: "1px solid var(--border-subtle)",
                            }}>
                                <span style={{
                                    fontFamily: "var(--font-jetbrains-mono)",
                                    fontSize: "11px",
                                    color: "var(--text-tertiary)",
                                    letterSpacing: "0.08em",
                                }}>
                                    {education.period}
                                </span>
                                <span style={{ width: "1px", height: "12px", background: "var(--border-mid)", display: "inline-block" }} />
                                <span style={{
                                    fontFamily: "var(--font-jetbrains-mono)",
                                    fontSize: "11px",
                                    color: "var(--accent-primary)",
                                    letterSpacing: "0.08em",
                                }}>
                                    {education.gpa}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <span style={{
                            fontFamily: "var(--font-jetbrains-mono)",
                            fontSize: "10px",
                            letterSpacing: "0.18em",
                            color: "var(--text-tertiary)",
                            textTransform: "uppercase",
                            display: "block",
                            marginBottom: "28px",
                        }}>
                            Certifications
                        </span>

                        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                            {certifications.map((cert, i) => (
                                <div key={cert.name} style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr auto",
                                    alignItems: "start",
                                    gap: "20px",
                                    padding: "20px 0",
                                    borderBottom: i < certifications.length - 1 ? "1px solid var(--border-subtle)" : "none",
                                }}>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                        <span style={{
                                            fontFamily: "var(--font-general-sans)",
                                            fontSize: "14px",
                                            color: "var(--text-primary)",
                                        }}>
                                            {cert.name}
                                        </span>
                                        <span style={{
                                            fontFamily: "var(--font-jetbrains-mono)",
                                            fontSize: "11px",
                                            color: "var(--accent-primary)",
                                            letterSpacing: "0.06em",
                                            textTransform: "uppercase",
                                        }}>
                                            {cert.issuer}
                                        </span>
                                    </div>
                                    <span style={{
                                        fontFamily: "var(--font-jetbrains-mono)",
                                        fontSize: "11px",
                                        color: "var(--text-tertiary)",
                                        whiteSpace: "nowrap",
                                    }}>
                                        {cert.year}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
