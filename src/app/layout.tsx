import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jaspreet Singh — Full Stack Web Developer (MERN Stack)",
  description:
    "Editorial developer portfolio of Jaspreet Singh, a Full Stack Web Developer based in Chandigarh, India specializing in React, Next.js, Node.js, Express, MongoDB, and Socket.io.",
  keywords: [
    "Jaspreet Singh",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Chandigarh",
    "Next.js",
    "React.js",
    "Node.js",
    "Socket.io",
    "ReRead",
    "Choice Tailor",
  ],
  authors: [{ name: "Jaspreet Singh", url: "https://github.com/withjass19" }],
  openGraph: {
    title: "Jaspreet Singh — Full Stack Web Developer",
    description:
      "Building full-stack web products iteratively with React, Next.js, Node.js, MongoDB, and real-time Socket.io.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#0a0a0a] text-[#f4f4f5] antialiased" suppressHydrationWarning>
        <div aria-hidden="true" className="grain-overlay" />
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
