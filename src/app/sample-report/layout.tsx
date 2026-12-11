import type { Metadata } from "next";

// This page is a client component, so its title, description and canonical
// URL live here.
export const metadata: Metadata = {
  title: "Sample Report — See What You Get",
  description:
    "See an example of a Test Your World report. Clear results, every organism we tested for, plain English, no guesswork.",
  alternates: { canonical: "/sample-report" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
