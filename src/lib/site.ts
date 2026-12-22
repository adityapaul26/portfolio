/**
 * Resolves the canonical site origin for metadata, sitemap.xml, and robots.txt.
 */
export function getSiteUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    const normalized = /^https?:\/\//i.test(explicitUrl)
      ? explicitUrl
      : `https://${explicitUrl}`;
    return normalized.replace(/\/+$/, "");
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return `https://${vercelProdUrl.replace(/\/+$/, "")}`;
  }

  const vercelPreviewUrl = process.env.VERCEL_URL?.trim();
  if (vercelPreviewUrl) {
    return `https://${vercelPreviewUrl.replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}
