import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { StructuredData } from "@/components/StructuredData";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fatemehrostami.dev"),
  title: {
    default: "Fatemeh Rostami | Lead Software Engineer",
    template: "%s | Fatemeh Rostami"
  },
  description: "Lead software engineer at SCOREalytics, leading the AI pipeline for a legal regulatory-intelligence platform. Background in backend and data engineering with Laravel, Symfony and Snowflake. Based in Istanbul, Türkiye.",
  keywords: [
    "Fatemeh Rostami",
    "Lead Software Engineer",
    "Backend Engineer",
    "SCOREalytics",
    "REST API",
    "RAG Systems",
    "LangChain Developer",
    "LLM Integration",
    "Vector Databases",
    "FastAPI",
    "Python AI Developer",
    "Laravel Expert",
    "Symfony Developer",
    "Microservices",
    "ETL Pipelines",
    "Snowflake",
    "Data Engineering",
    "Istanbul Developer",
    "Remote Software Engineer"
  ],
  authors: [{ name: "Fatemeh Rostami", url: "https://github.com/timi-ro" }],
  creator: "Fatemeh Rostami",
  publisher: "Fatemeh Rostami",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fatemehrostami.dev",
    title: "Fatemeh Rostami | Lead Software Engineer",
    description: "Lead software engineer at SCOREalytics, leading the AI pipeline for a legal regulatory-intelligence platform. Based in Istanbul, Türkiye.",
    siteName: "Fatemeh Rostami Portfolio",
    images: [
      {
        url: "https://fatemehrostami.dev/og-image.jpg?v=2",
        width: 1774,
        height: 887,
        alt: "Fatemeh Rostami, Lead Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fatemeh Rostami | Lead Software Engineer",
    description: "Lead software engineer at SCOREalytics, leading the AI pipeline for a legal regulatory-intelligence platform. Based in Istanbul, Türkiye.",
    images: ["https://fatemehrostami.dev/og-image.jpg?v=2"],
    creator: "@frostami",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "https://fatemehrostami.dev/favicon.ico", sizes: "any" },
      { url: "https://fatemehrostami.dev/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "https://fatemehrostami.dev/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "https://fatemehrostami.dev/favicon.ico",
    apple: "https://fatemehrostami.dev/apple-touch-icon.jpg",
  },
  verification: {
    // Add your verification codes here after deployment
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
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
        <meta name="google-site-verification" content="Qzn0I0oP3C5_8t4BW0v5sNogzdlqXvAr03GRdrxMZlQ" />
        <GoogleAnalytics />
        <StructuredData />
        <meta property="og:logo" content="https://fatemehrostami.dev/og-image.jpg?v=2" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
