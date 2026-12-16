"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ArrowUpRight, Globe, Layers, Menu, Smartphone, X } from "lucide-react";
import { AppLink } from "@/components/apps/app-link";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MAIN_SITE_URL } from "@/lib/apps-catalog";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "All Apps", href: "/", matchType: null, icon: Layers },
  { label: "Mobile Apps", href: "/?type=mobile", matchType: "mobile", icon: Smartphone },
  { label: "Web Apps", href: "/?type=web", matchType: "web", icon: Globe },
] as const;

function AppsNavLinks({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type");
  const isHome = pathname === "/" || pathname === "/apps";

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          isHome &&
          ((item.matchType === null && !activeType) ||
            (item.matchType !== null && activeType === item.matchType));

        if (mobile) {
          return (
            <AppLink
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-heading font-bold text-base transition-colors border",
                isActive
                  ? "bg-primary/10 text-primary border-primary/30"
                  : "bg-secondary/40 text-foreground border-border/50 hover:bg-secondary"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </AppLink>
          );
        }

        return (
          <AppLink
            key={item.label}
            href={item.href}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5",
              isActive
                ? "text-foreground bg-secondary font-bold shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 font-medium"
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{item.label}</span>
          </AppLink>
        );
      })}
    </>
  );
}

export function AppsNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isPathPreview, setIsPathPreview] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const currentPath = window.location.pathname;
    if (currentPath === "/apps" || currentPath.startsWith("/apps/")) {
      setIsPathPreview(true);
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const corporateHomeHref = isPathPreview ? "/" : MAIN_SITE_URL;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print",
          scrolled ? "py-2 sm:py-3" : "py-4"
        )}
      >
        <nav
          className={cn(
            "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 rounded-full",
            scrolled
              ? "bg-background/90 dark:bg-zinc-950/90 backdrop-blur-md border border-border/60 shadow-lg py-2.5 mx-3 sm:mx-6 lg:mx-auto"
              : "bg-background/50 backdrop-blur-sm border border-border/40 py-2.5 mx-3 sm:mx-6 lg:mx-auto"
          )}
        >
          {/* Brand */}
          <AppLink href="/" className="flex items-center group shrink-0">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden bg-white p-0.5 border border-border/60 shadow-sm flex items-center justify-center shrink-0">
              <Image
                src="/images/rh-official-logo.jpg"
                alt="RH Dynamics Apps Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
            <div className="ml-3 flex flex-col">
              <span className="font-heading font-black text-sm uppercase tracking-[0.14em] text-foreground leading-none">
                RH Dynamics Apps
              </span>
              <span className="text-[11px] font-mono tracking-wider text-muted-foreground uppercase mt-0.5 hidden sm:block">
                App Hub &amp; Store Compliance
              </span>
            </div>
          </AppLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1.5">
            <Suspense fallback={null}>
              <AppsNavLinks />
            </Suspense>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <Link
              href={corporateHomeHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-all"
            >
              <span>Main Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-foreground rounded-full hover:bg-secondary transition-colors"
              aria-label="Toggle apps navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl md:hidden pt-24 pb-8 px-5 overflow-y-auto no-print">
          <div className="max-w-md mx-auto flex flex-col gap-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground px-1">
              Catalogue Views
            </span>
            <Suspense fallback={null}>
              <AppsNavLinks mobile onNavigate={() => setMobileOpen(false)} />
            </Suspense>

            <div className="pt-4 mt-4 border-t border-border/60">
              <Link
                href={corporateHomeHref}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-primary text-primary-foreground shadow-md shadow-primary/20"
              >
                <span>Visit rhdynamics.in</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
