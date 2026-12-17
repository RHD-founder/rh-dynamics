import { Suspense } from "react";
import type { Metadata } from "next";
import { AppsDirectoryClient } from "@/components/apps/apps-directory-client";
import { APPS_PUBLIC_BASE_URL } from "@/lib/apps-catalog";

export const metadata: Metadata = {
  alternates: {
    canonical: APPS_PUBLIC_BASE_URL,
  },
};

export default function AppsDirectoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AppsDirectoryClient />
    </Suspense>
  );
}
