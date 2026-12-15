const notionBuckets = new Set([
  "prod-files-secure.s3.us-west-2.amazonaws.com",
  "s3.us-west-2.amazonaws.com",
]);

export function imageSource(url: string) {
  const parsed = URL.parse(url);
  if (!parsed) return { key: url, requiresLocal: false };

  const requiresLocal =
    notionBuckets.has(parsed.hostname) ||
    (parsed.hostname.endsWith(".amazonaws.com") &&
      parsed.searchParams.has("X-Amz-Signature"));
  const key = `${parsed.origin}${parsed.pathname}${requiresLocal ? "" : parsed.search}`;
  return { key, requiresLocal };
}

export function resolveImage(url: string, map: Record<string, string>) {
  const { key, requiresLocal } = imageSource(url);
  return map[key] ?? map[url] ?? (requiresLocal ? undefined : url);
}
