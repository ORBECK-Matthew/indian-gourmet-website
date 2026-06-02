import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://indian-gourmet.nc";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/mentions-legales", "/politique-de-confidentialite"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
