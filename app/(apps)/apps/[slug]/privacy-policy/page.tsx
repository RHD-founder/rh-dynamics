import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { AppComplianceLayout } from "@/components/apps/app-compliance-layout";
import { PolicySectionList } from "@/components/apps/policy-section-list";
import { APPS_PUBLIC_BASE_URL, getAllAppSlugs, getAppBySlug } from "@/lib/apps-catalog";

export function generateStaticParams() {
  return getAllAppSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) return { title: "Privacy Policy Not Found" };

  return {
    title: `Privacy Policy — ${app.name}`,
    description: `Official store Privacy Policy and data protection notice for ${app.name} by RHD Software Solutions LLP.`,
    alternates: {
      canonical: `${APPS_PUBLIC_BASE_URL}/${app.slug}/privacy-policy`,
    },
  };
}

export default async function AppPrivacyPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const tocSections = [
    { id: "data-safety-snapshot", title: "Store Data Safety Snapshot" },
    ...app.privacySections.map((s) => ({ id: s.id, title: s.title })),
  ];

  return (
    <AppComplianceLayout
      app={app}
      activeDoc="privacy-policy"
      docTitle="Privacy Policy"
      docSubtitle={`Official privacy disclosure and store compliance statement for ${app.name}, published by RHD Software Solutions LLP.`}
      sections={tocSections}
    >
      <section
        id="data-safety-snapshot"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
          <span>Store Data Safety Snapshot</span>
        </h2>
        <div className="p-4 rounded-xl bg-secondary/30 border border-border/60 text-xs font-mono space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-muted-foreground">
            <span>Collects user data?</span>
            <span className="text-foreground font-bold">{app.dataSafety.collectsData}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-muted-foreground">
            <span>Shares data with third parties?</span>
            <span className="text-foreground font-bold">{app.dataSafety.sharesData}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-muted-foreground">
            <span>Data encrypted in transit?</span>
            <span className="text-foreground font-bold">{app.dataSafety.encryptedInTransit}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-muted-foreground">
            <span>Data deletion mechanism:</span>
            <span className="text-foreground font-bold">{app.dataSafety.dataDeletion}</span>
          </div>
        </div>
      </section>

      <PolicySectionList sections={app.privacySections} startIndex={1} />
    </AppComplianceLayout>
  );
}
