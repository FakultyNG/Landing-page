import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer, Header } from "@/components";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reeplay.app"),
  title: {
    default: "Reeplay | Black Entertainment, Curated for You",
    template: "%s | Reeplay",
  },
  description: "Discover carefully selected African and Black entertainment on Reeplay—stories and experiences worth watching.",
  applicationName: "Reeplay",
  keywords: ["Reeplay", "African entertainment", "Black entertainment", "African streaming"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Reeplay",
    title: "Reeplay | Black Entertainment, Curated for You",
    description: "Discover carefully selected African and Black entertainment—stories and experiences worth watching.",
  },
  twitter: {
    card: "summary",
    title: "Reeplay | Black Entertainment, Curated for You",
    description: "Discover carefully selected African and Black entertainment—stories and experiences worth watching.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Reeplay",
  url: "https://reeplay.app",
  email: "we@reeplay.app",
  sameAs: [
    "https://instagram.com/reeplayapp",
    "https://www.linkedin.com/company/reeplayinc/",
    "https://facebook.com/reeplayapp",
    "https://twitter.com/reeplayapp",
    "https://www.tiktok.com/@reeplayapp",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
