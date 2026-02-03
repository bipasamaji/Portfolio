import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "bipasa-maji.code - Full-Stack Engineer | AI | Systems",
  description: "Portfolio of Bipasa Maji - Full-Stack Engineer specializing in AI, distributed systems, and scalable architectures. Interactive VS Code-style portfolio.",
  keywords: ["Bipasa Maji", "Full-Stack Engineer", "AI", "Machine Learning", "Portfolio", "Software Engineer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrains.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
