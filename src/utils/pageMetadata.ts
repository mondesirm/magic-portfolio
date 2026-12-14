import { Meta } from "@once-ui-system/core";
import type { Metadata } from "next";

type PageMetadataProps = Parameters<typeof Meta.generate>[0];

function asUrlString(value: unknown): string | undefined {
  if (typeof value === "string" && value.length > 0) return value;
  if (value instanceof URL) return value.toString();
  return undefined;
}

/**
 * Once UI 1.7 writes rel=canonical only when language alternates are passed.
 * These pages have none, so the absolute page URL (openGraph.url) becomes the canonical.
 */
export function pageMetadata(props: PageMetadataProps): Metadata {
  const metadata = Meta.generate(props);
  const existing = asUrlString(metadata.alternates?.canonical);
  const openGraphUrl = asUrlString(
    metadata.openGraph && "url" in metadata.openGraph ? metadata.openGraph.url : undefined,
  );
  const canonical = existing ?? openGraphUrl;

  if (!canonical) return metadata;

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical,
    },
  };
}
