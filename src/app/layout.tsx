import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { MotionProvider } from "@/components/MotionProvider";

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
  title: "Jaspreet Singh — Full Stack MERN Developer",
  description:
    "Portfolio of Jaspreet Singh, a Full Stack MERN Developer based in Chandigarh, India. Building fast, real-time web apps with React, Next.js, Node.js, Express, MongoDB, and Socket.io in iterative Agile sprints.",
  keywords: [
    "Jaspreet Singh",
    "Full Stack MERN Developer",
    "Full Stack Web Developer Chandigarh",
    "MERN Stack Developer India",
    "Next.js",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Socket.io",
    "Supabase",
    "ReRead",
    "Choice Tailor",
  ],
  authors: [{ name: "Jaspreet Singh", url: "https://github.com/withjass19" }],
  creator: "Jaspreet Singh",
  openGraph: {
    title: "Jaspreet Singh — Full Stack MERN Developer",
    description:
      "Full Stack MERN Developer crafting production web apps like ReRead & Choice Tailor with React, Next.js, Node.js, MongoDB & Socket.io.",
    type: "website",
    locale: "en_IN",
    siteName: "Jaspreet Singh — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaspreet Singh — Full Stack MERN Developer",
    description:
      "Building real-world full-stack applications with React, Next.js, Node.js, MongoDB, and Socket.io — Chandigarh / Remote.",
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
        <MotionProvider>
          <SmoothScroll>
            <CustomCursor />
            {children}
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
