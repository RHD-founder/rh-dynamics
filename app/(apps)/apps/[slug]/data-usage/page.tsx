import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Database, Lock } from "lucide-react";
import { AppComplianceLayout } from "@/components/apps/app-compliance-layout";
import { PolicySectionList } from "@/components/apps/policy-section-list";
import { APPS_PUBLIC_BASE_URL, getAllAppSlugs, getAppBySlug } from "@/lib/apps-catalog";
import { cn } from "@/lib/utils";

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
  if (!app) return { title: "Data Usage Not Found" };

  return {
    title: `Data Usage, Safety & Deletion — ${app.name}`,
    description: `Google Play Data Safety disclosure, device permission rationale, and data deletion instructions for ${app.name}.`,
    alternates: {
      canonical: `${APPS_PUBLIC_BASE_URL}/${app.slug}/data-usage`,
    },
  };
}

export default async function AppDataUsagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const tocSections = [
    { id: "data-safety-matrix", title: "Google Play & Store Data Safety Matrix" },
    { id: "permissions-matrix", title: "Device Permissions Breakdown" },
    ...app.dataUsageSections.map((s) => ({ id: s.id, title: s.title })),
  ];

  return (
    <AppComplianceLayout
      app={app}
      activeDoc="data-usage"
      docTitle="Data Usage & Safety"
      docSubtitle={`Transparent breakdown of data handling, device permissions, and deletion steps for ${app.name}.`}
      sections={tocSections}
    >
      {/* Data Safety Matrix */}
      <section
        id="data-safety-matrix"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-primary shrink-0" />
          <span>01. Google Play &amp; Store Data Safety Matrix</span>
        </h2>

        <div className="divide-y divide-border/50 rounded-xl border border-border/60 bg-secondary/30 text-xs font-mono">
          <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-muted-foreground">Data Collected</span>
            <span className="text-foreground font-bold sm:text-right">{app.dataSafety.collectsData}</span>
          </div>
          <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-muted-foreground">Data Shared with Third Parties</span>
            <span className="text-foreground font-bold sm:text-right">{app.dataSafety.sharesData}</span>
          </div>
          <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-muted-foreground">Encryption in Transit</span>
            <span className="text-foreground font-bold sm:text-right">{app.dataSafety.encryptedInTransit}</span>
          </div>
          <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-muted-foreground">Account / Data Deletion</span>
            <span className="text-foreground font-bold sm:text-right">{app.dataSafety.dataDeletion}</span>
          </div>
          <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-muted-foreground">Children&apos;s Privacy</span>
            <span className="text-foreground font-bold sm:text-right">{app.dataSafety.childrenPolicy}</span>
          </div>
        </div>
      </section>

      {/* Device Permissions Breakdown */}
      <section
        id="permissions-matrix"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary shrink-0" />
          <span>02. Device Permissions Breakdown</span>
        </h2>
        <div className="space-y-3">
          {app.permissions.map((perm) => (
            <div
              key={perm.name}
              className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-1"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <strong className="text-xs sm:text-sm font-mono text-foreground">{perm.name}</strong>
                <span
                  className={cn(
                    "px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold border",
                    perm.required
                      ? "bg-primary/10 text-primary border-primary/25"
                      : "bg-secondary text-muted-foreground border-border/60"
                  )}
                >
                  {perm.required ? "Required" : "Optional"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                {perm.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PolicySectionList sections={app.dataUsageSections} startIndex={2} />
    </AppComplianceLayout>
  );
}
