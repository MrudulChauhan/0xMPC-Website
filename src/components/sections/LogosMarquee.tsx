"use client";

const row1 = ["BINANCE", "BYBIT", "OKX", "KUCOIN", "CRYPTO.COM", "GATE.IO", "MEXC", "HTX", "BITGET", "BITMART", "LBANK", "BINANCE", "BYBIT", "OKX", "KUCOIN", "CRYPTO.COM"];
const row2 = ["POLYGON", "HACKEN", "CERTIK", "OPENZEPPELIN", "TRAIL OF BITS", "CERTORA", "COINMARKETCAP", "LI.FI", "ACROSS", "UNISWAPX", "POLYGON", "HACKEN", "CERTIK", "OPENZEPPELIN"];

export default function LogosMarquee() {
    return (
        <section className="relative px-0 py-[clamp(60px,8vh,100px)] bg-[var(--bg-primary)] overflow-hidden">
            <p
                className="text-center text-[var(--text-secondary)] font-medium mb-10 px-6"
                style={{ fontSize: "clamp(14px, 1vw, 18px)", fontFamily: "var(--font-general-sans)", maxWidth: "600px", margin: "0 auto 40px" }}
            >
                Protocols, Exchanges &amp; Partners I&apos;ve Worked With
            </p>

            {/* Row 1 — right to left */}
            <div className="relative w-full overflow-hidden mb-6">
                <div className="flex animate-marquee-reverse group-hover:[animation-play-state:paused]">
                    {row1.map((name, i) => (
                        <div
                            key={i}
                            className="flex items-center shrink-0 mx-10 text-[var(--text-tertiary)] text-[13px] tracking-[0.15em] uppercase hover:text-[var(--text-primary)] transition-colors duration-300 cursor-default"
                            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                        >
                            {name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Row 2 — left to right */}
            <div className="relative w-full overflow-hidden">
                <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
                    {row2.map((name, i) => (
                        <div
                            key={i}
                            className="flex items-center shrink-0 mx-10 text-[var(--text-tertiary)] text-[13px] tracking-[0.15em] uppercase hover:text-[var(--text-primary)] transition-colors duration-300 cursor-default"
                            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                        >
                            {name}
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 30s linear infinite;
        }
      `}</style>
        </section>
    );
}
