import { APPS_SUBDOMAIN_URL } from "@/lib/apps-catalog";

export const dynamic = "force-static";

export function GET() {
  const body = `User-agent: *
Allow: /

Sitemap: ${APPS_SUBDOMAIN_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
