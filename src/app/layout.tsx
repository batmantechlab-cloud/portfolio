import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.SITE_URL || "https://batmantechlab.com"
  ),
  title: {
    default:
      "Batman Tech Lab — Customized Software Solutions & Product Development",
    template: "%s | Batman Tech Lab",
  },
  description:
    "Batman Tech Lab provides all types of IT services and customized software solutions — web development, e-commerce platforms, SaaS products, and digital tools for businesses across industries.",
  keywords: [
    "Customized Software Solutions",
    "Product Development",
    "IT Services",
    "Web Development",
    "Next.js Development",
    "React Development",
    "E-Commerce Development",
    "Shopify Development",
    "Software Development Company",
    "Frontend Development",
    "Backend Development",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "B2B E-Commerce",
    "SaaS Development",
    "Karur",
    "Tamil Nadu",
    "India",
    "Web Application Development",
    "Batman Tech Lab",
  ],
  authors: [{ name: "Batman Tech Lab" }],
  creator: "Batman Tech Lab",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Batman Tech Lab",
    title: "Batman Tech Lab — Customized Software Solutions & Product Development",
    description:
      "Batman Tech Lab provides all types of IT services — customized software solutions, web development, e-commerce, and product development for businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Batman Tech Lab — Customized Software Solutions & Product Development",
    description:
      "Batman Tech Lab provides all types of IT services and customized software solutions for businesses.",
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
  verification: {
    google: "HVtfN2MFrRx9G1xXNkiKUSw8hl7w7oVFFLRAEdV6zMs",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Batman Tech Lab",
              url:
                process.env.SITE_URL || "https://batmantechlab.com",
              description:
                "Batman Tech Lab provides all types of IT services and customized software solutions — web development, e-commerce platforms, SaaS products, and digital tools for businesses.",
              knowsAbout: [
                "Web Development",
                "Next.js",
                "React",
                "E-Commerce",
                "TypeScript",
                "Node.js",
                "Tailwind CSS",
                "Shopify",
                "SEO",
              ],
              sameAs: [
                "https://www.linkedin.com/in/sathish-kumar-s-17861425a/",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Karur",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
