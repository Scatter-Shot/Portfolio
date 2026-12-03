import { Anton, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { NexusProvider } from "@/context/NexusContext";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "Varun Kumar Kaushik // NEXUS PROTOCOL — Systems & Frontend Architect",
  description:
    "Interactive Persona-inspired developer portfolio of Varun Kumar Kaushik — showcasing C++ game engine architecture, GLSL shaders, React/Next.js systems, and kinetic UI choreography.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FFE600] text-[#0c0b05]">
        <NexusProvider>{children}</NexusProvider>
      </body>
    </html>
  );
}
