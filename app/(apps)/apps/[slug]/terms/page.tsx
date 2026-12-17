import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  if (!app) return { title: "Terms Not Found" };

  return {
    title: `Terms & Conditions — ${app.name}`,
    description: `Official End-User License Agreement and Terms of Use for ${app.name} by RHD Software Solutions LLP.`,
    alternates: {
      canonical: `${APPS_PUBLIC_BASE_URL}/${app.slug}/terms`,
    },
  };
}

export default async function AppTermsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  const tocSections = app.termsSections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <AppComplianceLayout
      app={app}
      activeDoc="terms"
      docTitle="Terms & Conditions"
      docSubtitle={`Official End-User License Agreement (EULA) and Terms of Use governing ${app.name}.`}
      sections={tocSections}
    >
      <PolicySectionList sections={app.termsSections} />
    </AppComplianceLayout>
  );
}
