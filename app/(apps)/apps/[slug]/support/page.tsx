import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HelpCircle, Mail, Phone, ShieldCheck } from "lucide-react";
import { AppComplianceLayout } from "@/components/apps/app-compliance-layout";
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
  if (!app) return { title: "Support Not Found" };

  return {
    title: `Support & FAQs — ${app.name}`,
    description: `Official developer support channels, troubleshooting checklist, and FAQs for ${app.name}.`,
    alternates: {
      canonical: `${APPS_PUBLIC_BASE_URL}/${app.slug}/support`,
    },
  };
}

export default async function AppSupportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const tocSections = [
    { id: "support-channels", title: "Developer Support Channels" },
    { id: "troubleshooting", title: "Bug Report Checklist" },
    { id: "faqs", title: "Frequently Asked Questions" },
  ];

  return (
    <AppComplianceLayout
      app={app}
      activeDoc="support"
      docTitle="App Support"
      docSubtitle={`Official user assistance, bug reporting, and developer contact portal for ${app.name}.`}
      sections={tocSections}
    >
      {/* Developer Support Channels */}
      <section
        id="support-channels"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
          <span className="text-primary font-mono text-sm">01.</span>
          <span>Developer Support Channels</span>
        </h2>
        <p className="text-sm text-muted-foreground font-light leading-relaxed mb-5">
          Need help with {app.name}? Reach the RHD Software Solutions LLP engineering desk directly using any channel below. Standard support response SLA is within 24–48 business hours.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-1.5">
            <div className="flex items-center gap-2 text-foreground font-bold">
              <Mail className="w-4 h-4 text-primary" />
              <span>Primary App Support</span>
            </div>
            <a href={`mailto:${app.supportEmail}`} className="text-primary hover:underline font-bold block">
              {app.supportEmail}
            </a>
            <span className="text-muted-foreground block">Technical help, bug reports &amp; data requests</span>
          </div>

          <div className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-1.5">
            <div className="flex items-center gap-2 text-foreground font-bold">
              <Phone className="w-4 h-4 text-primary" />
              <span>Escalation &amp; Enterprise Desk</span>
            </div>
            <a href="mailto:founder@rhdynamics.in" className="text-primary hover:underline font-bold block">
              founder@rhdynamics.in
            </a>
            <span className="text-muted-foreground block">+91 86388 75149 (Mon–Sat, 9 AM – 7 PM IST)</span>
          </div>
        </div>
      </section>

      {/* Bug Report Checklist */}
      <section
        id="troubleshooting"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight mb-4 flex items-center gap-2">
          <span className="text-primary font-mono text-sm">02.</span>
          <span>Bug Report Checklist</span>
        </h2>
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono mb-4 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Including these details helps our engineers reproduce and patch issues faster.</span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm font-mono text-muted-foreground">
          <li>• App Name &amp; Version: {app.name} ({app.version})</li>
          <li>• Device Model &amp; OS Version (e.g., Android 15 / iOS 18 / Chrome)</li>
          <li>• Brief steps to reproduce the unexpected behavior</li>
          <li>• Screenshot or error text (without sensitive private documents)</li>
        </ul>
      </section>

      {/* FAQs */}
      <section
        id="faqs"
        className="p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/40 backdrop-blur-md space-y-4"
      >
        <h2 className="text-xl sm:text-2xl font-heading font-black tracking-tight flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary shrink-0" />
          <span>03. Frequently Asked Questions</span>
        </h2>

        <div className="space-y-3">
          {app.supportFaqs.map((faq) => (
            <div
              key={faq.question}
              className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-1.5"
            >
              <h3 className="text-sm font-heading font-bold text-foreground">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </AppComplianceLayout>
  );
}
