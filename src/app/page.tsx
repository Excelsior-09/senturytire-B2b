import LandingPageClient from "@/components/LandingPageClient";
import { TYRE_PRODUCTS, BUSINESS_EMAIL } from "@/data/products";

export default function HomePage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com").replace(/\/$/, "");

  // Strictly factual structured data based solely on verified catalogue entries
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Sentury Tyres | International Tyre Products & B2B Enquiries",
        url: siteUrl,
        description:
          "Explore Sentury Tyres passenger car, SUV and van products. Discover tyre specifications and contact our international B2B enquiry channel for product and distribution enquiries.",
        inLanguage: "en",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "B2B Trade Enquiries",
          email: BUSINESS_EMAIL,
        },
      },
      {
        "@type": "ItemList",
        name: "Sentury Tyres Verified Product Portfolio",
        numberOfItems: TYRE_PRODUCTS.length,
        itemListElement: TYRE_PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: `Sentury ${product.name}`,
            category: `${product.season} Tyre - ${product.applicationLabel}`,
            description: product.shortDescription,
            url: product.officialUrl,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPageClient />
    </>
  );
}
