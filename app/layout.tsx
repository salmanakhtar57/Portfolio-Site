import type { Metadata } from "next";
import "./globals.css";
import "remixicon/fonts/remixicon.css";
import Script from "next/script";
import { metadataSEO } from "@/config/seo";
import { RouteTransition } from "@/components/motion/Reveal";
import { BASE_URL } from "@/lib/site";

export const metadata: Metadata = metadataSEO;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased">
        <RouteTransition>{children}</RouteTransition>

        {/* Structured Data: Directly connects your portfolio to your LinkedIn and GitHub */}
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Salman Akhtar",
              alternateName: "salman-akhtar",
              url: BASE_URL,
              image:
                `${BASE_URL}/photo-gallery/my-picture.png`,
              jobTitle: "Python Backend & AI Engineer",
              worksFor: {
                "@type": "Organization",
                name: "WanderCode",
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lahore",
                addressCountry: "PK",
              },
              sameAs: [
                "https://www.linkedin.com/in/salman-akhtar-09a210198/",
                "https://github.com/salmanakhtar57",
              ],
              description:
                "Python backend and AI engineer specializing in Django, FastAPI, PostgreSQL, LLM applications, and RESTful APIs.",
            }),
          }}
        />
      </body>
    </html>
  );
}
