import { APPS_CATALOG, APPS_SUBDOMAIN_URL } from "@/lib/apps-catalog";

export const dynamic = "force-static";

export function GET() {
  const lastMod = new Date().toISOString();

  const urls: Array<{ loc: string; priority: string }> = [
    { loc: APPS_SUBDOMAIN_URL, priority: "1.0" },
  ];

  for (const app of APPS_CATALOG) {
    urls.push(
      { loc: `${APPS_SUBDOMAIN_URL}/${app.slug}`, priority: "0.9" },
      { loc: `${APPS_SUBDOMAIN_URL}/${app.slug}/privacy-policy`, priority: "0.8" },
      { loc: `${APPS_SUBDOMAIN_URL}/${app.slug}/terms`, priority: "0.7" },
      { loc: `${APPS_SUBDOMAIN_URL}/${app.slug}/data-usage`, priority: "0.8" },
      { loc: `${APPS_SUBDOMAIN_URL}/${app.slug}/support`, priority: "0.7" }
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
