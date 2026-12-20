import type { Metadata } from "next";

export const SITE_URL = "https://sanjanahr.com";
export const DEFAULT_OG_IMAGE = "/images/talent-bridge.webp";

/** Per-page canonical + Open Graph URL. Spread into a page's `metadata`. */
export function pageSeo(path: string): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  return {
    alternates: { canonical: path },
    openGraph: {
      url: `${SITE_URL}${path}`,
      siteName: "Sanjana International",
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1400, height: 933, alt: "Sanjana International" }],
    },
    twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE] },
  };
}
