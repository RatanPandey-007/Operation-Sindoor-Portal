import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Operation Sindoor | Indian Air Force Internship Project",
  description: "Educational group project completed during an Indian Air Force Internship. Exploring modern defence technology, strategic operations, multidisciplinary engineering, and collaborative research.",
  keywords: [
    "Indian Air Force", 
    "Operation Sindoor", 
    "Defence Technology", 
    "Radar Systems", 
    "Satellite Communication", 
    "Cyber Security",
    "Military Intelligence",
    "Mission Planning"
  ],
  authors: [{ name: "Team Operation Sindoor" }],
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#000814] text-white font-sans">
        {children}
      </body>
    </html>
  );
}
