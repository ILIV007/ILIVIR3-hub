export function decodeProjectSlug(encodedSlug: string): string | undefined {
  try {
    return decodeURIComponent(encodedSlug);
  } catch {
    return undefined;
  }
}

export function normalizeRoutePath(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}
