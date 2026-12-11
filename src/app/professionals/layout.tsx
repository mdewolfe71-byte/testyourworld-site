import type { Metadata } from "next";

// This page is a client component, so its title, description and canonical
// URL live here.
export const metadata: Metadata = {
  title: "For Professionals — Partner Program",
  description:
    "A partner program for home inspectors, HVAC techs and suppliers. Lab-analyzed air quality results, fast turnaround and branded client reports.",
  alternates: { canonical: "/professionals" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
