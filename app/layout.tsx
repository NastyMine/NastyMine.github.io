import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://georgie-melody.sites.openai.com"),
  title: "Georgie Melody — Jamaican Soul. Florida Heat.",
  description: "The official home of independent reggae, dancehall, and R&B artist Georgie Melody.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Georgie Melody — Jamaican Soul. Florida Heat.",
    description: "Reggae, dancehall, and R&B. Independently made.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 882, alt: "Georgie Melody — Jamaican Soul. Florida Heat." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Georgie Melody — Jamaican Soul. Florida Heat.",
    description: "Reggae, dancehall, and R&B. Independently made.",
    images: ["/og.png"],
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
