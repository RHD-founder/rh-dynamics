import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";
import { MAIN_SITE_URL } from "@/lib/apps-catalog";

export function AppsFooter() {
  return (
    <footer className="bg-background border-t border-border/60 text-foreground relative overflow-hidden no-print">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-border/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="w-8 h-8 rounded-xl overflow-hidden bg-white p-0.5 border border-border/60 shadow-sm flex items-center justify-center shrink-0">
                <Image
                  src="/images/rh-official-logo.jpg"
                  alt="RH Dynamics Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-black text-base uppercase tracking-wider">
                RHD Software Solutions LLP
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-secondary text-foreground/80 border border-border/60 font-semibold">
                LLPIN ACN-1931
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 font-semibold">
                <ShieldCheck className="w-3 h-3" /> DPIIT Startup India
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
              Official software catalogue, Google Play &amp; App Store privacy disclosures, data safety declarations, and support hub for RH Dynamics products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <a
              href="mailto:support@rhdynamics.in"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary/60 hover:bg-secondary border border-border/60 text-foreground transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-primary" />
              <span>support@rhdynamics.in</span>
            </a>
            <Link
              href={MAIN_SITE_URL}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-bold transition-colors"
            >
              <span>rhdynamics.in</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} RHD Software Solutions LLP (RH Dynamics). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 justify-center">
            <Link href={`${MAIN_SITE_URL}/company-policy`} className="hover:text-foreground transition-colors">
              Corporate Rule Book
            </Link>
            <Link href={`${MAIN_SITE_URL}/privacy-policy`} className="hover:text-foreground transition-colors">
              Corporate Privacy
            </Link>
            <Link href={`${MAIN_SITE_URL}/terms-and-conditions`} className="hover:text-foreground transition-colors">
              Corporate Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
