import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CURRENT_ROLE } from "@/lib/identity";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `Mahmoud ABD ELKream | ${CURRENT_ROLE}`,
  description: `${CURRENT_ROLE} · Front-End Developer · HealthTech & IoT Builder · IT Student at Borg El Arab University of Technology · Alexandria, Egypt`,
  keywords: ["Front-End Developer", "UI/UX Designer", "HealthTech", "IoT", "Startup Founder", "SecureCode", "XOperations", "Portfolio", "Mahmoud ABD ELKream", "AAFFIAT"],
  authors: [{ name: "Mahmoud ABD ELKream" }],
  icons: {
    icon: "/logo.svg",
    apple: "/projects/profile-photo.png",
  },
  openGraph: {
    title: `Mahmoud ABD ELKream | ${CURRENT_ROLE}`,
    description: `${CURRENT_ROLE}. From winning 1st place for Egypt at AAFFIAT to building products serving 1,000+ users.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#050505] text-foreground overflow-x-hidden`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
