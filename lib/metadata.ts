import { Metadata } from "next";

const BASE_URL = "https://namrahtradingllc.com";

export function pageMeta(pathNoSlashes: string, title: string, description: string): Metadata {
  const cleanPath = pathNoSlashes.replace(/^\/|\/$/g, "");
  const url = cleanPath ? `${BASE_URL}/${cleanPath}/` : `${BASE_URL}/`;
  const fullTitle = `${title} | Namrah Trading LLC`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Namrah Trading LLC",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${BASE_URL}/assets/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: "Namrah Trading LLC",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${BASE_URL}/assets/og-image.jpg`],
    },
  };
}
