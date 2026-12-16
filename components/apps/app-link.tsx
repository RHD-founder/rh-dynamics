"use client";

import * as React from "react";
import Link from "next/link";

type NextLinkProps = React.ComponentPropsWithoutRef<typeof Link>;

export interface AppLinkProps extends Omit<NextLinkProps, "href"> {
  href: string;
}

function prefixAppsPath(href: string): string {
  if (!href || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("#")) {
    return href;
  }
  if (href === "/") {
    return "/apps";
  }
  if (href.startsWith("/?")) {
    return `/apps${href.slice(1)}`;
  }
  if (href === "/apps" || href.startsWith("/apps/") || href.startsWith("/apps?")) {
    return href;
  }
  return href.startsWith("/") ? `/apps${href}` : `/apps/${href}`;
}

/**
 * Renders canonical subdomain paths (e.g. "/pdf-manager-pro") during SSR so
 * crawlers on app.rhdynamics.in index clean URLs, while seamlessly adapting
 * to "/apps/..." when previewed directly via localhost:3000/apps or preview URLs.
 */
export function AppLink({ href, ...props }: AppLinkProps) {
  const [usePrefix, setUsePrefix] = React.useState(false);

  React.useEffect(() => {
    const pathname = window.location.pathname;
    if (pathname === "/apps" || pathname.startsWith("/apps/")) {
      setUsePrefix(true);
    }
  }, []);

  const resolvedHref = usePrefix ? prefixAppsPath(href) : href;

  return <Link href={resolvedHref} {...props} />;
}
