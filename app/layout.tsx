import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
  title: "Oussama Ahorig — Ingénieur Logiciel | Full Stack Java",
  description:
    "Portfolio de Oussama Ahorig, Ingénieur Logiciel et Développeur Full Stack Java (Spring Boot, Angular, React, React Native, Flutter, Docker).",
  openGraph: {
    title: "Oussama Ahorig — Ingénieur Logiciel | Full Stack Java",
    description:
      "Portfolio de Oussama Ahorig, Ingénieur Logiciel et Développeur Full Stack Java (Spring Boot, Angular, React, React Native, Flutter, Docker).",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0f14",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
