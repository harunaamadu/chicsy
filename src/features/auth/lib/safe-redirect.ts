/** Only allow same-site relative paths (blocks open redirects like "//evil.com"). */
export function getSafeRedirect(url?: string | null) {
  return url && url.startsWith("/") && !url.startsWith("//") ? url : "/";
}