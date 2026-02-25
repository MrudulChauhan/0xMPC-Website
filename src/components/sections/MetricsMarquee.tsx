"use client";

export default function MetricsMarquee() {
    const metrics = [
        { value: "$14B+", label: "SETTLEMENTS" },
        { value: "80,000+", label: "USERS" },
        { value: "$1B+", label: "TVL SECURED" },
        { value: "30+", label: "PROJECTS SHIPPED" },
        { value: "6", label: "TIER-1 AUDITS" },
        { value: "11+", label: "EXCHANGE LISTINGS" },
        { value: "15+", label: "COUNTRIES" },
    ];

    const items = [...metrics, ...metrics]; // duplicate for seamless loop

    return (
        <div
            className="relative w-full overflow-hidden border-t border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            style={{ padding: "18px 0" }}
        >
            {/* Fade edges */}
            <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />

            <div className="group flex items-center w-max">
                <div className="flex items-center animate-marquee group-hover:[animation-play-state:paused]">
                    {items.map((item, i) => (
                        <div key={i} className="flex items-center gap-8 pr-8">
                            <div className="flex items-center gap-3">
                                <span
                                    className="text-[var(--accent-primary)] text-[14px] font-semibold"
                                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                                >
                                    {item.value}
                                </span>
                                <span
                                    className="text-[var(--text-secondary)] text-[13px] tracking-[0.08em]"
                                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                                >
                                    {item.label}
                                </span>
                            </div>
                            <span className="text-[var(--accent-primary)] text-xs">◆</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
        </div>
    );
}
