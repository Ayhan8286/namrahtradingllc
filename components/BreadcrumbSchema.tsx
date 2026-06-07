import React from "react";

export interface BreadcrumbItem {
  name: string;
  item: string; // E.g., "fleet-and-equipment" or "fleet-and-equipment/leasing"
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
}

export const BreadcrumbSchema = ({ items }: BreadcrumbSchemaProps) => {
  const BASE_URL = "https://namrahtradingllc.com";

  const itemListElement = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${BASE_URL}/`,
    },
    ...items.map((item, index) => {
      const cleanPath = item.item.replace(/^\/|\/$/g, "");
      const url = cleanPath ? `${BASE_URL}/${cleanPath}/` : `${BASE_URL}/`;
      return {
        "@type": "ListItem",
        "position": index + 2,
        "name": item.name,
        "item": url,
      };
    }),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": itemListElement,
  };

  // Generate a unique script ID based on items
  const uniqueId = `breadcrumb-schema-${items.map(i => i.name).join("-").toLowerCase().replace(/[^a-z0-9]/g, "-")}`;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
