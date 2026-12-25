import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CURRENT_ROLE, NAME, SITE_URL } from "@/lib/identity";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fafaf7",
};

const description = `${CURRENT_ROLE}. 1st place for Egypt at AAFFIAT, and Prepify, an exam platform used by 1,000+ students.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${NAME} | ${CURRENT_ROLE}`,
  description,
  keywords: ["SecureCode", "XOperations", "Prepify", "Medoniq", "AquaFlow", "Portfolio", NAME, "Alexandria", "Egypt"],
  authors: [{ name: NAME }],
  icons: {
    icon: "/logo.svg",
    apple: "/projects/profile-photo.png",
  },
  openGraph: {
    title: `${NAME} | ${CURRENT_ROLE}`,
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
