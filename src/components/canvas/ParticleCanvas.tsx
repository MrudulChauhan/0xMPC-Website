"use client";

import { useRef, useEffect } from "react";

export default function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const isMobile = width < 768;
        const PARTICLE_COUNT = isMobile ? 600 : 2800;
        const CONNECTION_DISTANCE = isMobile ? 80 : 140;
        const MOUSE_RADIUS = isMobile ? 100 : 180;

        const mouse = { x: -9999, y: -9999, scrollY: 0 };

        interface Particle {
            x: number;
            y: number;
            z: number;
            vx: number;
            vy: number;
            size: number;
            opacity: number;
            color: string;
        }

        const COLORS = ["#6C5CE7", "#00D2FF", "#00FF88"];

        const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            z: Math.random() * 2,
            vx: (Math.random() - 0.5) * 0.15,
            vy: (Math.random() - 0.5) * 0.15,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.2,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }));

        const onMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const onScroll = () => {
            mouse.scrollY = window.scrollY;
        };

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("scroll", onScroll);
        window.addEventListener("resize", resize);

        let time = 0;

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            time += 0.003;

            particles.forEach((p) => {
                // Sine wave drift
                p.x += p.vx + Math.sin(time + p.z) * 0.05;
                p.y += p.vy + Math.cos(time * 0.7 + p.z) * 0.05;

                // Wrap
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                // Mouse gravity
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MOUSE_RADIUS && dist > 1) {
                    const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.6;
                    p.x += (dx / dist) * force * 2.5;
                    p.y += (dy / dist) * force * 2.5;
                }

                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color.replace(")", `, ${p.opacity})`).replace("rgb", "rgba").replace("#", "");

                // Use proper hex-to-rgba conversion
                const hexColor = p.color;
                const r = parseInt(hexColor.slice(1, 3), 16);
                const g = parseInt(hexColor.slice(3, 5), 16);
                const b = parseInt(hexColor.slice(5, 7), 16);
                ctx.fillStyle = `rgba(${r},${g},${b},${p.opacity})`;
                ctx.fill();
            });

            // Connections
            for (let i = 0; i < particles.length; i++) {
                const a = particles[i];
                for (let j = i + 1; j < particles.length; j++) {
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < CONNECTION_DISTANCE) {
                        const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.25;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(108,92,231,${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animRef.current = requestAnimationFrame(animate);
        };

        animRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 0 }}
        />
    );
}
