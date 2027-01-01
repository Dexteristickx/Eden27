import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { siteConfig } from "@/config/site-config";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eden27.com"),
  title: `${siteConfig.coupleNames} · EDEN27 Wedding`,
  description: `Mr & Mrs Opatoki and Apst & Rev’d (Mrs) Olufolaju invite you to celebrate the wedding of ${siteConfig.coupleNames} on February 20, 2027 at Seliat Hall, Felele Road, Ibadan. RSVP to receive your allocated reception seat number.`,
  openGraph: {
    title: `${siteConfig.coupleNames} · #Eden'27 Wedding`,
    description: `Join us at Seliat Hall, Felele Road, Ibadan on February 20, 2027 as we celebrate the union of ${siteConfig.coupleNames}.`,
    url: "https://eden27.com",
    siteName: "EDEN27 Wedding",
    images: [
      {
        url: "/images/prewedding/studio-royal-couple.webp",
        width: 933,
        height: 1400,
        alt: `${siteConfig.coupleNames} — #Eden'27`,
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.coupleNames} · #Eden'27 Wedding`,
    description: `Celebrate with ${siteConfig.coupleNames} on February 20, 2027 at Seliat Hall, Ibadan.`,
    images: ["/images/prewedding/studio-royal-couple.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeClass = `theme-${siteConfig.theme}`;

  return (
    <html lang="en" className={`${themeClass} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-serif), ui-serif, Georgia, serif" }}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
