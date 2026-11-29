/**
 * Utility functions for serializing and deserializing pipelines into shareable URLs.
 * Pure client-side compression (Privacy-First DB, Zero Cost).
 */

export interface ShareablePipelinePayload {
  name?: string;
  description?: string;
  steps: Array<{
    toolId: string;
    settings: Record<string, unknown>;
  }>;
}

/**
 * Encodes a pipeline into a compressed, URL-safe Base64 preset string.
 */
export function encodePipelineToUrl(
  steps: Array<{ toolId: string; settings: Record<string, unknown> }>,
  name?: string,
  description?: string,
): string {
  const compactPayload = {
    n: name || undefined,
    d: description || undefined,
    s: steps.map((s) => ({
      t: s.toolId,
      c: s.settings && Object.keys(s.settings).length > 0 ? s.settings : undefined,
    })),
  };

  const json = JSON.stringify(compactPayload);
  // URL safe utf8 base64
  const base64 = btoa(encodeURIComponent(json));

  const url = new URL(window.location.href);
  url.search = ""; // clear existing queries
  url.searchParams.set("preset", base64);
  return url.toString();
}

/**
 * Decodes a preset string from URL query parameters.
 */
export function decodePipelineFromUrl(param: string): ShareablePipelinePayload | null {
  try {
    const json = decodeURIComponent(atob(param));
    const data = JSON.parse(json);

    // Compact schema
    if (Array.isArray(data.s)) {
      return {
        name: data.n,
        description: data.d,
        steps: data.s.map((item: { t: string; c?: Record<string, unknown> }) => ({
          toolId: item.t,
          settings: item.c || {},
        })),
      };
    }

    // Standard schema fallback
    if (Array.isArray(data.steps)) {
      return {
        name: data.name,
        description: data.description,
        steps: data.steps.map((item: { toolId: string; settings?: Record<string, unknown> }) => ({
          toolId: item.toolId,
          settings: item.settings || {},
        })),
      };
    }

    return null;
  } catch {
    return null;
  }
}
