import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://georgie-melody.roadrunnaz.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mr Melody — Jamaican Soul. Florida Heat.",
  description: "The official home of independent reggae, dancehall, and R&B artist Mr Melody.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mr Melody — Jamaican Soul. Florida Heat.",
    description: "Reggae, dancehall, and R&B. Independently made.",
    type: "website",
    images: [{ url: "/youtube-thumbnails/track-03.jpg", width: 1280, height: 720, alt: "Mr Melody — Jamaican Soul. Florida Heat." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mr Melody — Jamaican Soul. Florida Heat.",
    description: "Reggae, dancehall, and R&B. Independently made.",
    images: ["/youtube-thumbnails/track-03.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
