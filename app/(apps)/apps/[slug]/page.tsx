import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  FileCheck2,
  HelpCircle,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AppIcon } from "@/components/apps/app-icon";
import { AppLink } from "@/components/apps/app-link";
import { CopyUrlButton } from "@/components/apps/copy-url-button";
import {
  APPS_ADS_TXT_URL,
  APPS_PUBLIC_BASE_URL,
  IS_APPS_SUBDOMAIN_LIVE,
  MAIN_SITE_URL,
  getAllAppSlugs,
  getAppBySlug,
} from "@/lib/apps-catalog";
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

  if (!app) {
    return {
      title: "App Not Found",
    };
  }

  return {
    title: `${app.name} — App Overview & Store Compliance`,
    description: app.shortDescription,
    openGraph: {
      title: `${app.name} — App Overview & Store Compliance`,
      description: app.shortDescription,
      url: `${APPS_PUBLIC_BASE_URL}/${app.slug}`,
      ...(app.iconImage
        ? {
            images: [
              {
                url: app.iconImage,
                width: 512,
                height: 512,
                alt: `${app.name} Icon`,
              },
            ],
          }
        : {}),
    },
    alternates: {
      canonical: `${APPS_PUBLIC_BASE_URL}/${app.slug}`,
    },
  };
}

export default async function AppOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const complianceDocs = [
    {
      title: "Privacy Policy",
      description: "Official store-ready privacy policy & data handling statement.",
      path: `/${app.slug}/privacy-policy`,
      url: `${APPS_PUBLIC_BASE_URL}/${app.slug}/privacy-policy`,
      icon: Lock,
    },
    {
      title: "Terms & Conditions",
      description: "License terms, usage guidelines, and legal disclaimers.",
      path: `/${app.slug}/terms`,
      url: `${APPS_PUBLIC_BASE_URL}/${app.slug}/terms`,
      icon: FileCheck2,
    },
    {
      title: "Data Usage & Deletion",
      description: "Google Play Data Safety declarations, permissions & deletion guide.",
      path: `/${app.slug}/data-usage`,
      url: `${APPS_PUBLIC_BASE_URL}/${app.slug}/data-usage`,
      icon: Database,
    },
    {
      title: "App Support & FAQs",
      description: "Developer contact channels, SLA, and troubleshooting FAQs.",
      path: `/${app.slug}/support`,
      url: `${APPS_PUBLIC_BASE_URL}/${app.slug}/support`,
      icon: HelpCircle,
    },
  ];

  const isLive = app.status === "Live";

  return (
    <div className="relative overflow-hidden py-10 sm:py-14">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Back Link */}
        <div>
          <AppLink
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Apps Catalogue</span>
          </AppLink>
        </div>

        {/* Hero Card */}
        <section className="relative rounded-3xl border border-border/70 bg-card/60 backdrop-blur-md p-6 sm:p-10 overflow-hidden">
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none",
              app.accentGradient
            )}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="space-y-5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 overflow-hidden",
                    app.iconImage
                      ? "border-border/70 bg-card shadow-md"
                      : "bg-primary/10 border-primary/25 text-primary"
                  )}
                >
                  <AppIcon
                    iconKey={app.iconKey}
                    iconImage={app.iconImage}
                    alt={app.name}
                    className="w-7 h-7"
                  />
                </div>
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border",
                    isLive
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                      : "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
                  )}
                >
                  {app.status}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-secondary/70 border border-border/60 text-foreground">
                  {app.type === "mobile" ? "Mobile App" : "Web App"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-secondary/70 border border-border/60 text-primary font-semibold">
                  {app.category}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-foreground mb-3">
                  {app.name}
                </h1>
                <p className="text-base sm:text-xl text-muted-foreground font-light leading-relaxed">
                  {app.tagline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {app.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-background/80 border border-border/70 text-foreground"
                  >
                    {platform}
                  </span>
                ))}
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-background/80 border border-border/70 text-muted-foreground">
                  {app.version} • Effective {app.effectiveDate}
                </span>
                {app.packageId && (
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-background/80 border border-border/70 text-foreground">
                    {app.packageId}
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{app.privacyBadge}</span>
              </div>
            </div>

            {/* Store / Launch Actions */}
            <div className="flex flex-col gap-3 w-full lg:w-72 shrink-0 p-5 rounded-2xl bg-background/80 border border-border/70">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Distribution &amp; Access
              </span>

              {app.storeLinks.playStore && (
                <a
                  href={app.storeLinks.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-primary/20"
                >
                  <span>Google Play Store</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {app.storeLinks.appStore && (
                <a
                  href={app.storeLinks.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-foreground text-background text-xs font-mono font-bold uppercase tracking-wider"
                >
                  <span>Apple App Store</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {app.storeLinks.webApp && isLive && (
                <a
                  href={app.storeLinks.webApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider"
                >
                  <span>Launch Web App</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {!isLive && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-mono text-amber-700 dark:text-amber-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {app.type === "mobile"
                        ? "Store Listing Preparing"
                        : "Dedicated Release Preparing"}
                    </span>
                  </div>
                  <p className="text-[11px] opacity-90 leading-relaxed">
                    {app.storeLinks.webApp
                      ? `Dedicated endpoint reserved at ${app.storeLinks.webApp.replace("https://", "")}.`
                      : "All compliance URLs below are live and ready for Play Console & App Store Connect submission."}
                  </p>
                </div>
              )}

              {isLive && !app.storeLinks.playStore && !app.storeLinks.appStore && !app.storeLinks.webApp && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-700 dark:text-emerald-300">
                  Live mobile release. Official privacy, terms, data usage, and support pages are active below.
                </div>
              )}

              {app.storeLinks.marketingPage && (
                <a
                  href={`${MAIN_SITE_URL}${app.storeLinks.marketingPage}`}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-secondary/70 hover:bg-secondary border border-border/70 text-foreground text-xs font-mono font-semibold transition-colors"
                >
                  <span>Learn More on rhdynamics.in</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                </a>
              )}

              <AppLink
                href={`/${app.slug}/privacy-policy`}
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-secondary/40 hover:bg-secondary border border-border/60 text-foreground text-xs font-mono transition-colors"
              >
                <span>Open Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </AppLink>
            </div>
          </div>
        </section>

        {/* What It Does */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
              01 // Product Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
              What {app.name} Does
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-4xl">
              {app.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {app.features.map((feat) => (
              <div
                key={feat.title}
                className="p-5 rounded-2xl border border-border/70 bg-card/50 backdrop-blur-md space-y-2"
              >
                <div className="flex items-center gap-2 text-foreground font-heading font-bold text-base">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{feat.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Permissions & Architecture */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 p-6 rounded-2xl border border-border/70 bg-card/50 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary" />
              <h2 className="text-lg font-heading font-black">Architecture &amp; Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {app.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-secondary/70 border border-border/60 text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="pt-3 border-t border-border/50 space-y-2 text-xs font-mono text-muted-foreground">
              <div className="flex justify-between gap-2">
                <span>Collects Data:</span>
                <span className="text-foreground font-semibold text-right">
                  {app.dataSafety.collectsData}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Shares Data:</span>
                <span className="text-foreground font-semibold text-right">
                  {app.dataSafety.sharesData}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl border border-border/70 bg-card/50 space-y-4">
            <h2 className="text-lg font-heading font-black">
              Device Permissions &amp; Access Scope
            </h2>
            <div className="space-y-3">
              {app.permissions.map((perm) => (
                <div
                  key={perm.name}
                  className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs sm:text-sm font-mono font-bold text-foreground">
                      {perm.name}
                    </span>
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
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {perm.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Free vs. Pro Comparison (when configured) */}
        {app.pricingComparison && (
          <section className="space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
                02 // Free vs. {app.pricingComparison.proLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
                {app.pricingComparison.freeLabel} vs. {app.pricingComparison.proLabel}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-border/70 bg-card/50 backdrop-blur-md">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border/60 bg-secondary/40 font-mono uppercase tracking-wider text-[11px] text-muted-foreground">
                    <th className="py-3.5 px-5 font-bold">Feature</th>
                    <th className="py-3.5 px-5 font-bold">{app.pricingComparison.freeLabel}</th>
                    <th className="py-3.5 px-5 font-bold text-primary">
                      {app.pricingComparison.proLabel}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {app.pricingComparison.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-secondary/20 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-foreground">{row.feature}</td>
                      <td className="py-3.5 px-5 text-muted-foreground font-mono">{row.free}</td>
                      <td className="py-3.5 px-5 text-foreground font-mono font-semibold">
                        {row.pro}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {app.pricingComparison.footnote && (
              <p className="text-xs font-mono text-muted-foreground leading-relaxed">
                {app.pricingComparison.footnote}
              </p>
            )}
          </section>
        )}

        {/* Store Listing & Compliance URLs */}
        <section className="space-y-5">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
              {app.pricingComparison ? "03" : "02"} // Google Play Console &amp; App Store Connect Links
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-tight">
              Store Listing &amp; Compliance URLs
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Ready-to-paste public URLs hosted on{" "}
              <code className="text-foreground font-mono">
                {IS_APPS_SUBDOMAIN_LIVE ? "app.rhdynamics.in" : "rhdynamics.in/apps"}
              </code>{" "}
              for store submission forms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complianceDocs.map((doc) => {
              const Icon = doc.icon;
              return (
                <div
                  key={doc.path}
                  className="p-5 rounded-2xl border border-border/70 bg-card/50 backdrop-blur-md flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-heading font-bold text-foreground">
                        {doc.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {doc.description}
                    </p>
                    <div className="p-2.5 rounded-xl bg-secondary/50 border border-border/60 text-[11px] font-mono text-foreground break-all">
                      {doc.url}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                    <CopyUrlButton url={doc.url} />
                    <AppLink
                      href={doc.path}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-mono font-bold hover:bg-primary/90 transition-colors"
                    >
                      <span>Open Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                  </div>
                </div>
              );
            })}
          </div>

          {app.type === "mobile" && (
            <div className="p-4 sm:p-5 rounded-2xl border border-border/70 bg-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-foreground block">
                  AdMob app-ads.txt Verification URL
                </span>
                <span className="text-xs font-mono text-muted-foreground break-all">
                  {APPS_ADS_TXT_URL}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <CopyUrlButton url={APPS_ADS_TXT_URL} label="Copy app-ads.txt" />
                <a
                  href="/app-ads.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary hover:bg-secondary/80 border border-border/70 text-foreground text-xs font-mono font-semibold transition-colors"
                >
                  <span>View File</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
