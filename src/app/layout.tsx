import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { profile } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shubham Bhosale — Java Backend Engineer",
  description:
    "Backend systems, made visible. Shubham Bhosale is a Java Backend Engineer in Pune, India, building secure Spring Boot services — from legacy Spring applications to modern products like PaisaSync.",
  applicationName: "Shubham Bhosale — Portfolio",
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: [
    "Shubham Bhosale",
    "Java Backend Engineer",
    "Spring Boot",
    "Java developer",
    "Backend engineer Pune",
    "Spring Security",
    "PaisaSync",
  ],
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shubham Bhosale — Java Backend Engineer",
    title: "Shubham Bhosale — Java Backend Engineer",
    description:
      "I build secure backend systems — from legacy Spring applications to modern Spring Boot products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Bhosale — Java Backend Engineer",
    description:
      "I build secure backend systems — from legacy Spring applications to modern Spring Boot products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06070b",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.identity,
  url: profile.github,
  sameAs: [profile.github, profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Spring",
    "REST APIs",
    "MySQL",
    "Flyway",
    "React",
    "TypeScript",
    "Application security",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${manrope.variable} ${jetbrains.variable}`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <noscript>
          <style>{`#intro{display:none!important}`}</style>
        </noscript>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}