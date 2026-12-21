import { Metadata } from "next";
import { BASE_URL } from "@/lib/site";

const title = "Salman Akhtar | Python Backend & AI Engineer";
const description =
  "Salman Akhtar is a Python backend and AI engineer based in Lahore, Pakistan, building scalable APIs and LLM-powered applications with Django, FastAPI, and LangChain.";

export const metadataSEO: Metadata = {
  metadataBase: new URL(BASE_URL),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url: BASE_URL,
    siteName: "Salman Akhtar",
    images: [
      {
        url: "/photo-gallery/my-picture.png",
        width: 1149,
        height: 1369,
        alt: "Salman Akhtar - Python Backend & AI Engineer",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/photo-gallery/my-picture.png"],
  },
};
