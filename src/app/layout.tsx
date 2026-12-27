import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { STUDIO_INFO } from "@/data/studioData";
import { assetPath } from "@/lib/assetPath";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F3ED",
  colorScheme: "light",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        metadataBase: new URL(siteUrl),
        alternates: { canonical: siteUrl },
      }
    : {}),
  title: "AVS° STUDIOS — Creative Production Studio | Mumbai, India",
  description:
    "AVS° STUDIOS is an independent creative production studio in Mumbai specialising in photography, filmmaking, video post-production, graphic design, creative direction and content production. Every frame has a purpose.",
  keywords: [
    "AVS Studios",
    "Mumbai creative production studio",
    "photography Mumbai",
    "filmmaking Mumbai",
    "video post-production",
    "creative direction",
    "brand films",
    "product photography",
    "wedding photography Mumbai",
  ],
  authors: [{ name: "AVS° STUDIOS" }],
  openGraph: {
    title: "AVS° STUDIOS — Creative Production.",
    description:
      "Every frame has a purpose. Independent creative production studio based in Mumbai, Maharashtra, India.",
    type: "website",
    locale: "en_IN",
    siteName: "AVS° STUDIOS",
    images: [
      {
        url: assetPath("/images/hero-camera-set.jpg"),
        width: 1280,
        height: 720,
        alt: "AVS° STUDIOS cinema camera rig and 35mm film rolls on travertine stone",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AVS° STUDIOS — Creative Production.",
    description:
      "Independent creative production studio in Mumbai. Every frame has a purpose.",
    images: [assetPath("/images/hero-camera-set.jpg")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: STUDIO_INFO.name,
    description: STUDIO_INFO.supportingStatement,
    creator: {
      "@type": "Organization",
      name: STUDIO_INFO.name,
      email: STUDIO_INFO.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      sameAs: [STUDIO_INFO.instagramUrl],
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-paper text-ink">
        <div className="film-grain" aria-hidden="true" />
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
