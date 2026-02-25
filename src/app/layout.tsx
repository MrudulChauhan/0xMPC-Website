import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/ui/SmoothScroll";
import "./globals.css";

const neueMontrealClass = Space_Grotesk({
  variable: "--font-neue-montreal",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const generalSansClass = Inter({
  variable: "--font-general-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMonoClass = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mrudul Chauhan — DeFi Product & Growth Leader | 0xMPC",
  description:
    "Product leader with 8+ years in Web3. $14B+ in DeFi settlements shipped. Building intent-based yield infrastructure at ORBT Protocol.",
  openGraph: {
    title: "Mrudul Chauhan — DeFi Product & Growth Leader | 0xMPC",
    description: "$14B+ in DeFi settlements. 80K+ users scaled. $1B+ TVL secured. Currently at ORBT Protocol.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${neueMontrealClass.variable} ${generalSansClass.variable} ${jetbrainsMonoClass.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
