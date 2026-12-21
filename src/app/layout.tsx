import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import RecaptchaProvider from "@/src/components/providers/RecaptchaProvider";
import SiteLoader from "../components/layout/SiteLoader";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import { SITE_URL } from "@/src/config/site.config";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "The Lex Witness 12th Annual Pharma Legal & Compliance Summit 2026",
    template: "%s | PLCS 2026",
  },

  description:
    "Pharma Legal & Compliance Summit (PLCS) brings together pharmaceutical industry leaders, legal experts and compliance professionals.",

  openGraph: {
    title: "The Lex Witness 12th Annual Pharma Legal & Compliance Summit 2026",
    description:
      "Join industry leaders, legal experts and compliance professionals at the Pharma Legal & Compliance Summit 2026.",
    url: siteUrl,
    siteName: "Pharma Legal & Compliance Summit",
    images: [
      {
        url: "/PLCS26-LOGO.jpg",
        width: 1536,
        height: 1088,
        alt: "The Lex Witness 12th Annual Pharma Legal & Compliance Summit 2026",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "The Lex Witness 12th Annual Pharma Legal & Compliance Summit 2026",
    description:
      "The Lex Witness 12th Annual Pharma Legal & Compliance Summit 2026 – Legal, regulatory and compliance insights for the pharmaceutical industry.",
    images: ["/PLCS26-LOGO.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black antialiased">
        <SiteLoader />
        <RecaptchaProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="bottom-right" />
          <Footer />
        </RecaptchaProvider>
      </body>
    </html>
  );
}
