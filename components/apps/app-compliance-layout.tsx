"use client";

import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Calendar,
  ChevronRight,
  Database,
  FileCheck2,
  HelpCircle,
  LayoutGrid,
  Lock,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { AppLink } from "@/components/apps/app-link";
import type { AppCatalogItem } from "@/lib/apps-catalog";
import { cn } from "@/lib/utils";

export type AppDocTab = "overview" | "privacy-policy" | "terms" | "data-usage" | "support";

interface TocSection {
  id: string;
  title: string;
}

interface AppComplianceLayoutProps {
  app: AppCatalogItem;
  activeDoc: AppDocTab;
  docTitle: string;
  docSubtitle: string;
  sections: TocSection[];
  children: React.ReactNode;
}

const DOC_TABS: Array<{
  key: AppDocTab;
  label: string;
  pathSuffix: string;
  icon: typeof LayoutGrid;
}> = [
  { key: "overview", label: "Overview", pathSuffix: "", icon: LayoutGrid },
  { key: "privacy-policy", label: "Privacy Policy", pathSuffix: "/privacy-policy", icon: Lock },
  { key: "terms", label: "Terms & Conditions", pathSuffix: "/terms", icon: FileCheck2 },
  { key: "data-usage", label: "Data Usage & Safety", pathSuffix: "/data-usage", icon: Database },
  { key: "support", label: "Support", pathSuffix: "/support", icon: HelpCircle },
];

export function AppComplianceLayout({
  app,
  activeDoc,
  docTitle,
  docSubtitle,
  sections,
  children,
}: AppComplianceLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden py-10 sm:py-14">
      {/* Print Stylesheet for Store Review / Archival PDF Export */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 15mm;
          }
          body {
            background-color: #ffffff !important;
            color: #0f172a !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          header, footer, aside, .no-print, button, a[href^="#"] {
            display: none !important;
          }
          #app-compliance-content {
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .print-watermark {
            display: block !important;
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            opacity: 0.05 !important;
            width: 460px !important;
            z-index: 0 !important;
            pointer-events: none !important;
          }
          section {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin-bottom: 18px !important;
            border: 1px solid #e2e8f0 !important;
            background-color: #f8fafc !important;
            padding: 16px !important;
            border-radius: 8px !important;
          }
        }
      `}</style>

      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none no-print" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-primary/5 rounded-full blur-[140px] pointer-events-none no-print" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-muted-foreground mb-6 no-print"
        >
          <AppLink href="/" className="hover:text-foreground transition-colors">
            Apps Hub
          </AppLink>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60" />
          <AppLink href={`/${app.slug}`} className="hover:text-foreground transition-colors">
            {app.name}
          </AppLink>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-semibold">{docTitle}</span>
        </nav>

        {/* Top Corporate & App Header */}
        <div className="mb-10 pb-8 border-b border-border/60">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-secondary border border-border/80 text-foreground inline-flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-primary" />
              RHD Software Solutions LLP
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-secondary/60 text-muted-foreground border border-border/50 font-medium">
              ACN-1931
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> DPIIT Startup India
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
              MSME Registered
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/25">
                  {app.name}
                </span>
                {app.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-secondary/70 text-foreground border border-border/60"
                  >
                    {platform}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-foreground mb-3">
                {docTitle}: {app.name}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground font-light max-w-3xl leading-relaxed">
                {docSubtitle}
              </p>
            </div>

            {/* Official Logo & Print/Save PDF */}
            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-4 shrink-0">
              <div className="p-2 rounded-2xl bg-white border border-border/60 shadow-lg shadow-black/5">
                <Image
                  src="/images/rh-official-logo.jpg"
                  alt="RH Dynamics Official Logo"
                  width={96}
                  height={96}
                  className="w-20 sm:w-24 h-auto object-contain rounded-xl"
                  priority
                />
              </div>

              <div className="flex flex-col items-start md:items-end gap-1.5 text-xs font-mono text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>Effective: {app.effectiveDate}</span>
                </div>
                <div>Version: {app.version}</div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-xs font-bold transition-all shadow-md shadow-primary/25 cursor-pointer no-print"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* App Document Navigation Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-6 mt-7 border-t border-border/40 no-print">
            {DOC_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeDoc === tab.key;
              return (
                <AppLink
                  key={tab.key}
                  href={`/${app.slug}${tab.pathSuffix}`}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium whitespace-nowrap transition-all",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-secondary/40 text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/60"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </AppLink>
              );
            })}
          </div>
        </div>

        {/* 2-Column Document Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 sticky top-24 hidden lg:block no-print">
            <div className="p-6 rounded-2xl border border-border/70 bg-card/50 backdrop-blur-md shadow-sm">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary block mb-4">
                Document Sections
              </span>
              <div className="space-y-1.5">
                {sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center justify-between text-xs sm:text-sm font-mono text-muted-foreground hover:text-foreground hover:bg-secondary/60 py-2 px-3 rounded-lg transition-colors group"
                  >
                    <span className="truncate">
                      {idx + 1}. {sec.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary shrink-0 ml-1.5" />
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border/60 text-xs text-muted-foreground font-mono space-y-2">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Store &amp; Statutory Alignment</span>
                </div>
                <p className="font-light leading-relaxed">
                  Indian IT Act 2000, DPDP Act 2023, Google Play User Data Policy &amp; Apple App Review Guidelines.
                </p>
                <div className="pt-2">
                  <span className="block text-[11px] uppercase text-muted-foreground/70">
                    App Support &amp; Privacy Desk:
                  </span>
                  <a href={`mailto:${app.supportEmail}`} className="text-primary hover:underline font-bold">
                    {app.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Document Body */}
          <div id="app-compliance-content" className="lg:col-span-8 space-y-6 relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden print-watermark">
              <div className="sticky top-1/3 transform -translate-y-1/2">
                <Image
                  src="/images/rh-watermark.jpg"
                  alt="RH Dynamics Watermark"
                  width={460}
                  height={460}
                  className="w-[280px] sm:w-[420px] h-auto object-contain opacity-[0.038] dark:opacity-[0.048] mix-blend-multiply dark:mix-blend-screen pointer-events-none"
                />
              </div>
            </div>

            <div className="space-y-6 relative z-10">{children}</div>

            {/* Official RHD Software Solutions LLP Attestation */}
            <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-border/80 bg-secondary/30 backdrop-blur-md relative z-10">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-foreground">
                  Official Developer &amp; Entity Attestation
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm font-mono text-muted-foreground">
                <div className="space-y-1">
                  <strong className="text-foreground block font-bold mb-1">Registered Publisher:</strong>
                  <span>RHD Software Solutions LLP</span>
                  <br />
                  <span>LLPIN: ACN-1931</span>
                  <br />
                  <span>DPIIT Startup India &amp; MSME Registered</span>
                </div>
                <div className="space-y-1">
                  <strong className="text-foreground block font-bold mb-1">Corporate Addresses:</strong>
                  <span>Upper Assam HQ: Goranga, Golaghat, Assam 785603</span>
                  <br />
                  <span>Guwahati Hub: Sarumotoria, Guwahati, Assam 781036</span>
                  <br />
                  <span>
                    Email:{" "}
                    <a href={`mailto:${app.supportEmail}`} className="text-primary hover:underline font-bold">
                      {app.supportEmail}
                    </a>{" "}
                    |{" "}
                    <a href="mailto:founder@rhdynamics.in" className="text-primary hover:underline font-bold">
                      founder@rhdynamics.in
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
