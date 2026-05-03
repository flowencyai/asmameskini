"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Envoie un page_view à GA4 à chaque navigation (App Router).
 */
export function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!gaId || typeof window.gtag !== "function") return;
    const query = searchParams.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;
    window.gtag("config", gaId, {
      page_path: pagePath,
    });
  }, [pathname, searchParams]);

  return null;
}
