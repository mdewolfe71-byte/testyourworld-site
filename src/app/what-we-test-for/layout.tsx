import type { Metadata } from "next";

// This page is a client component, so its title, description and canonical
// URL live here.
export const metadata: Metadata = {
  title: "What We Test For — 182+ Organisms and Particles",
  description:
    "Every organism in our panel, every category explained. The reference library for your Test Your World report: what was found, what wasn't, and what it means.",
  alternates: { canonical: "/what-we-test-for" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
