import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RUHE — Beyond the Noise. Into Serenity.",
  description:
    "Discover thoughtfully curated journeys where meaningful experiences, comfort, and the beauty of travel come together.",
  metadataBase: new URL("https://ruheseele.com"),
  icons: {
    icon: "/images/logo-border.png",
    apple: "/images/logo-border.png",
  },
  openGraph: {
    title: "RUHE — Beyond the Noise. Into Serenity.",
    description:
      "Discover thoughtfully curated journeys where meaningful experiences, comfort, and the beauty of travel come together.",
    url: "https://ruheseele.com",
    siteName: "RUHE",
    images: ["/images/IMG_1253.jpg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RUHE — Beyond the Noise. Into Serenity.",
    description:
      "Discover thoughtfully curated journeys where meaningful experiences, comfort, and the beauty of travel come together.",
    images: ["/images/IMG_1253.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ruhe-ivory font-sans text-ruhe-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
