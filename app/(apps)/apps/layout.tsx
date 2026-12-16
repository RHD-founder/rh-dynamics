import type { Metadata } from "next";
import { AppsFooter } from "@/components/apps/apps-footer";
import { AppsNavbar } from "@/components/apps/apps-navbar";
import { APPS_SUBDOMAIN_URL } from "@/lib/apps-catalog";

export const metadata: Metadata = {
  metadataBase: new URL(APPS_SUBDOMAIN_URL),
  title: {
    default: "RH Dynamics Apps | Official Mobile & Web App Catalogue",
    template: "%s | RH Dynamics Apps",
  },
  description:
    "Official directory of mobile applications and web software by RHD Software Solutions LLP — including RH PDF Manager Pro, HabitPet, RH Core, and RH QMS — with Google Play and App Store privacy, terms, data usage, and support pages.",
  openGraph: {
    title: "RH Dynamics Apps | Official Mobile & Web App Catalogue",
    description:
      "Explore official mobile and web software engineered by RH Dynamics along with verified store privacy policies, data safety disclosures, and support documentation.",
    url: APPS_SUBDOMAIN_URL,
    siteName: "RH Dynamics Apps",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AppsHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppsNavbar />
      <main className="pt-20 min-h-screen">{children}</main>
      <AppsFooter />
    </>
  );
}
