// Site-wide SEO settings: the public address, the pages search engines should
// find (sitemap.ts) and the areas they should stay out of (robots.ts).

export const SITE_URL = "https://www.testyourworld.com";
export const SITE_NAME = "Test Your World";
export const SITE_TAGLINE = "Know What You're Breathing";
export const SITE_LOGO_PATH = "/images/tyw-logo-512.png";
export const SUPPORT_EMAIL = "support@testyourworld.com";

// Every public marketing page. Add a page here when you add it to the site.
// Left out on purpose: /order/success (checkout step), /home-inspector (redirects
// to /professionals) and /filter-first-look (hidden, returns 404 for now).
export const PUBLIC_ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/order", priority: 0.9, changeFrequency: "weekly" },
  { path: "/whole-filter-testing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/swab-testing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/just-for-fun", priority: 0.9, changeFrequency: "monthly" },
  { path: "/professionals", priority: 0.7, changeFrequency: "monthly" },
  { path: "/cost-calculator", priority: 0.6, changeFrequency: "monthly" },
  { path: "/learn-more", priority: 0.7, changeFrequency: "monthly" },
  { path: "/what-we-test-for", priority: 0.7, changeFrequency: "monthly" },
  { path: "/sample-report", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
];

// Private areas: never in the sitemap, disallowed in robots.txt. The client
// portal itself lives on a separate site; these cover any of its paths, plus
// checkout steps, individual reports and API routes, on this domain.
export const PRIVATE_PATHS = [
  "/api/",
  "/order/success",
  "/checkout",
  "/portal",
  "/admin",
  "/partner",
  "/reports/",
];
