// schema.org structured data (JSON-LD) for search engines. No street address,
// city or lab location goes in here — keep it that way.

import { fetchCatalogPrices, PRODUCTS, type ProductKey } from "@/lib/checkout";
import { SITE_LOGO_PATH, SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}${SITE_LOGO_PATH}`,
  email: SUPPORT_EMAIL,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SUPPORT_EMAIL,
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": ORG_ID },
};

/** FAQPage built from the same list the page renders, so it always matches the visible text. */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/**
 * Product + Offer for each key, priced from the live backend catalog
 * (GET /api/checkout/catalog). Prices are never hardcoded: a product the
 * catalog doesn't return is left out rather than shown with a guessed price.
 */
export async function productSchemas(items: { key: ProductKey; path: string; image: string }[]) {
  const prices = await fetchCatalogPrices();
  return items.flatMap(({ key, path, image }) => {
    const product = PRODUCTS.find((p) => p.key === key);
    const price = prices[key];
    if (!product || !price) return [];
    const url = `${SITE_URL}${path}`;
    const offers = (["usd", "cad"] as const)
      .filter((c) => price[c] > 0)
      .map((c) => ({
        "@type": "Offer",
        price: price[c].toFixed(2),
        priceCurrency: c.toUpperCase(),
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/order?product=${key}`,
        seller: { "@id": ORG_ID },
      }));
    if (offers.length === 0) return [];
    return [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.blurb,
        image: `${SITE_URL}${encodeURI(image)}`,
        url,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers,
      },
    ];
  });
}
