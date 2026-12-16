"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  Database,
  FileCheck2,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { AppIcon } from "@/components/apps/app-icon";
import { AppLink } from "@/components/apps/app-link";
import {
  APPS_CATALOG,
  getUniqueCategories,
  type AppCategory,
  type AppPlatform,
  type AppStatus,
  type AppType,
} from "@/lib/apps-catalog";
import { cn } from "@/lib/utils";

const STATUS_BADGE_STYLES: Record<AppStatus, string> = {
  Live: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  "Coming Soon": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  Beta: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
};

const PLATFORM_OPTIONS: Array<"all" | AppPlatform> = ["all", "Android", "iOS", "Web"];

function SearchParamsSync({
  onSync,
}: {
  onSync: (type: "all" | AppType, category: "all" | AppCategory) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const typeParam = searchParams.get("type");
    const nextType: "all" | AppType =
      typeParam === "mobile" || typeParam === "web" ? typeParam : "all";

    const catParam = searchParams.get("category");
    const nextCategory: "all" | AppCategory =
      catParam && getUniqueCategories().includes(catParam as AppCategory)
        ? (catParam as AppCategory)
        : "all";

    onSync(nextType, nextCategory);
  }, [searchParams, onSync]);

  return null;
}

export function AppsDirectoryClient() {
  const [selectedType, setSelectedType] = useState<"all" | AppType>("all");
  const [selectedCategory, setSelectedCategory] = useState<"all" | AppCategory>("all");
  const [selectedPlatform, setSelectedPlatform] = useState<"all" | AppPlatform>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleParamSync = useCallback(
    (type: "all" | AppType, category: "all" | AppCategory) => {
      setSelectedType(type);
      setSelectedCategory(category);
    },
    []
  );

  const categories = useMemo(() => getUniqueCategories(), []);

  const counts = useMemo(() => {
    const mobile = APPS_CATALOG.filter((a) => a.type === "mobile").length;
    const web = APPS_CATALOG.filter((a) => a.type === "web").length;
    return { all: APPS_CATALOG.length, mobile, web };
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return APPS_CATALOG.filter((app) => {
      if (selectedType !== "all" && app.type !== selectedType) return false;
      if (selectedCategory !== "all" && app.category !== selectedCategory) return false;
      if (selectedPlatform !== "all" && !app.platforms.includes(selectedPlatform)) return false;

      if (q) {
        const searchable = [
          app.name,
          app.tagline,
          app.shortDescription,
          app.fullDescription,
          app.category,
          ...app.platforms,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });
  }, [selectedType, selectedCategory, selectedPlatform, searchQuery]);

  const resetFilters = () => {
    setSelectedType("all");
    setSelectedCategory("all");
    setSelectedPlatform("all");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedType !== "all" ||
    selectedCategory !== "all" ||
    selectedPlatform !== "all" ||
    searchQuery.trim().length > 0;

  return (
    <div className="relative overflow-hidden pb-20">
      <Suspense fallback={null}>
        <SearchParamsSync onSync={handleParamSync} />
      </Suspense>
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 relative z-10">
        {/* Hero */}
        <section className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-mono font-bold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Software &amp; App Hub</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-foreground mb-4">
                RH Dynamics Software &amp; App Catalogue
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed">
                Explore official mobile applications and dedicated web platforms engineered by{" "}
                <strong className="text-foreground font-medium">RHD Software Solutions LLP</strong>{" "}
                — complete with transparent store privacy policies, terms, data safety declarations, and support documentation.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-2xl glass-card dark:glass-card-dark border border-border/70 text-xs font-mono">
                <span className="text-muted-foreground block text-[11px] uppercase">Catalogue</span>
                <span className="text-foreground font-bold text-sm">{counts.all} Products</span>
              </div>
              <div className="px-4 py-2.5 rounded-2xl glass-card dark:glass-card-dark border border-border/70 text-xs font-mono">
                <span className="text-muted-foreground block text-[11px] uppercase">Store Ready</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  DPDP &amp; Play Compliant
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Filter Bar */}
        <section className="mb-10 p-4 sm:p-6 rounded-2xl glass-card dark:glass-card-dark border border-border/70 space-y-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            {/* Type Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedType("all")}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer",
                  selectedType === "all"
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground border border-border/60"
                )}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>All ({counts.all})</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedType("mobile")}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer",
                  selectedType === "mobile"
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground border border-border/60"
                )}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile Apps ({counts.mobile})</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedType("web")}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer",
                  selectedType === "web"
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground border border-border/60"
                )}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Web Apps ({counts.web})</span>
              </button>
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search app, platform, category..."
                aria-label="Search apps catalogue"
                className="w-full h-10 pl-10 pr-9 rounded-full bg-background/80 border border-border/80 text-xs sm:text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-border/50 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mr-1">
                Category:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer border",
                  selectedCategory === "all"
                    ? "bg-foreground text-background border-foreground font-semibold"
                    : "bg-secondary/40 text-muted-foreground border-border/60 hover:text-foreground"
                )}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer border",
                    selectedCategory === cat
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "bg-secondary/40 text-muted-foreground border-border/60 hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Platform Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mr-1">
                Platform:
              </span>
              {PLATFORM_OPTIONS.map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setSelectedPlatform(platform)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer border",
                    selectedPlatform === platform
                      ? "bg-primary/15 text-primary border-primary/40 font-bold"
                      : "bg-secondary/40 text-muted-foreground border-border/60 hover:text-foreground"
                  )}
                >
                  {platform === "all" ? "All" : platform}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results Grid */}
        {filteredApps.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-border/80 bg-card/40 text-center space-y-4">
            <p className="text-base font-heading font-bold text-foreground">
              No apps match your selected filters.
            </p>
            <p className="text-xs sm:text-sm font-mono text-muted-foreground">
              Try clearing your search query or switching category and platform filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredApps.map((app) => (
              <article
                key={app.slug}
                className="group relative rounded-2xl border border-border/70 bg-card/60 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-50 pointer-events-none",
                    app.accentGradient
                  )}
                />

                <div className="relative z-10 space-y-5">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-2xl border border-border/70 flex items-center justify-center shrink-0 overflow-hidden",
                          app.iconImage
                            ? "bg-card"
                            : "bg-primary/10 border-primary/25 text-primary"
                        )}
                      >
                        <AppIcon
                          iconKey={app.iconKey}
                          iconImage={app.iconImage}
                          alt={app.name}
                          className="w-6 h-6"
                        />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                            {app.type === "mobile" ? "Mobile App" : "Web App"}
                          </span>
                          <span className="text-muted-foreground/40">•</span>
                          <span className="text-[11px] font-mono text-primary font-semibold">
                            {app.category}
                          </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-black font-heading tracking-tight text-foreground">
                          {app.name}
                        </h2>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider border shrink-0",
                        STATUS_BADGE_STYLES[app.status]
                      )}
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Platform Chips & Version */}
                  <div className="flex flex-wrap items-center gap-2">
                    {app.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-secondary/80 border border-border/60 text-foreground"
                      >
                        {platform}
                      </span>
                    ))}
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-background/70 border border-border/50 text-muted-foreground">
                      {app.version}
                    </span>
                    {app.packageId && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-background/70 border border-border/50 text-muted-foreground">
                        {app.packageId}
                      </span>
                    )}
                  </div>

                  {/* What It Does */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {app.shortDescription}
                  </p>

                  {/* Privacy / Architecture Highlight */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{app.privacyBadge}</span>
                  </div>

                  {/* Quick Store-Compliance Links */}
                  <div className="pt-4 border-t border-border/50">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block mb-2.5">
                      Store Compliance &amp; Static Docs:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <AppLink
                        href={`/${app.slug}/privacy-policy`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-secondary/50 hover:bg-secondary border border-border/60 text-foreground transition-colors"
                      >
                        <Lock className="w-3 h-3 text-primary" />
                        <span>Privacy</span>
                      </AppLink>
                      <AppLink
                        href={`/${app.slug}/terms`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-secondary/50 hover:bg-secondary border border-border/60 text-foreground transition-colors"
                      >
                        <FileCheck2 className="w-3 h-3 text-primary" />
                        <span>Terms</span>
                      </AppLink>
                      <AppLink
                        href={`/${app.slug}/data-usage`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-secondary/50 hover:bg-secondary border border-border/60 text-foreground transition-colors"
                      >
                        <Database className="w-3 h-3 text-primary" />
                        <span>Data Safety</span>
                      </AppLink>
                      <AppLink
                        href={`/${app.slug}/support`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-secondary/50 hover:bg-secondary border border-border/60 text-foreground transition-colors"
                      >
                        <HelpCircle className="w-3 h-3 text-primary" />
                        <span>Support</span>
                      </AppLink>
                    </div>
                  </div>
                </div>

                {/* Card Primary CTA */}
                <div className="relative z-10 mt-6 pt-4 border-t border-border/50 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-muted-foreground truncate">
                    /{app.slug}
                  </span>
                  <AppLink
                    href={`/${app.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-primary/20 transition-all"
                  >
                    <span>Explore App &amp; Store Docs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Helpful Info Footer Banner */}
        <section className="mt-14 p-6 sm:p-8 rounded-2xl glass-card dark:glass-card-dark border border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-black font-heading text-foreground">
              Need custom mobile or healthcare software?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
              Explore full engineering scopes, ABDM hospital systems, and enterprise case studies on our corporate website.
            </p>
          </div>
          <a
            href="https://rhdynamics.in/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background hover:opacity-90 text-xs font-mono font-bold uppercase tracking-wider shrink-0 transition-opacity"
          >
            <span>Request Project Consultation</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
