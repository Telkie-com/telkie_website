import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IS_PRODUCTION, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Telkie — Your WeChat specialist for hotels";
const description =
  "Telkie helps hotels set up their WeChat Official Account and guest journey, with specialist consultants, built-in translation, and ongoing support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Telkie",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: IS_PRODUCTION,
    follow: IS_PRODUCTION,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Telkie",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/telkie-logo-color.png`,
  description,
  sameAs: ["https://hk.linkedin.com/company/telkie"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
