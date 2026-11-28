// Keep production canonical URLs stable across Vercel preview deployments.
const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gofastgermany.com");
if (!["https:", "http:"].includes(configuredUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTP or HTTPS URL.");
}

export const siteUrl = configuredUrl.origin;
export const absoluteUrl = (pathname: string) => new URL(pathname, `${siteUrl}/`).toString();
