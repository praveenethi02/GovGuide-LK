export function getSiteUrl() {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return new URL("http://localhost:3000");
  try {
    return new URL(configured);
  } catch {
    return new URL("http://localhost:3000");
  }
}
