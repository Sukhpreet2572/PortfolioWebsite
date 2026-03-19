import type { Metadata } from "next";
import { ClientLayout } from "./client-layout";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Sukhpreet Kaur | Portfolio",
  description:
    "Aspiring software developer building practical projects in full-stack development, machine learning, and problem solving.",
  metadataBase: new URL(siteUrl),

  // Basic metadata
  applicationName: "Sukhpreet Kaur Portfolio",
  authors: [{ name: "Sukhpreet Kaur" }],
  keywords: [
    "Sukhpreet Kaur",
    "Portfolio",
    "Full Stack Developer",
    "Machine Learning",
    "Data Science",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
  ],

  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Sukhpreet Kaur | Portfolio",
    description:
      "Aspiring software developer building practical projects in full-stack development, machine learning, and problem solving.",
    siteName: "Sukhpreet Kaur",
    locale: "en_US",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sukhpreet Kaur - Portfolio",
      },
    ],
  },

  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: { url: "/apple-touch-icon.png" },
  },

  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: { readonly children: React.ReactNode }) {
  return <ClientLayout>{children}</ClientLayout>;
}
