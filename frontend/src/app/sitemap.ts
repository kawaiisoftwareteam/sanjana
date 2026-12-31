import type { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";

export const dynamic = "force-static";

const BASE = "https://sanjanahr.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/training",
    "/ethical-recruitment",
    "/sending-organization-bangladesh",
    "/japan",
    "/japan/master-plan-2027-2028",
    "/japan/ssw",
    "/japan/titp",
    "/japan/it-engineering",
    "/japan-employers",
    "/employers",
    "/candidates",
    "/jobs",
    "/cv-builder",
    "/contact",
    "/privacy-policy",
  ];

  const now = new Date("2026-12-20");
  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE}${route}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...jobs.map((job) => ({
      url: `${BASE}/jobs/apply/${job.id}/`,
      lastModified: new Date(job.posted),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
