/**
 * Guards for data that enters the editor from outside: diagram files the user
 * opens and image files they import as icons. Both are untrusted input - a
 * diagram is a shareable artefact, so anything it carries may have been
 * authored by someone else.
 */

export interface ParseFailure {
  ok: false;
  reason: 'malformed-json' | 'not-a-model' | 'unsupported-version';
  detail: string;
}

export interface ParseSuccess<T> {
  ok: true;
  value: T;
}

export type ParseResult<T> = ParseSuccess<T> | ParseFailure;

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/**
 * Structural check performed BEFORE the model reaches the store or the
 * reference validators (which assume `items`/`views` are present and would
 * throw on malformed input).
 */
export const isModelShaped = (value: unknown): boolean => {
  if (!isPlainObject(value)) return false;

  // These four are indexed directly all over the renderer.
  const arrayKeys = ['items', 'views', 'icons', 'colors'] as const;
  for (const key of arrayKeys) {
    if (value[key] !== undefined && !Array.isArray(value[key])) return false;
  }

  // A model without items and views is not a diagram we can open.
  if (!Array.isArray(value.items) || !Array.isArray(value.views)) return false;

  // Every entry has to be an object; the reducers assume `.id` access is safe.
  const allObjects = (arr: unknown[]) => {
    return arr.every((entry) => {
      return isPlainObject(entry);
    });
  };

  if (!allObjects(value.items) || !allObjects(value.views)) return false;
  if (Array.isArray(value.icons) && !allObjects(value.icons)) return false;
  if (Array.isArray(value.colors) && !allObjects(value.colors)) return false;

  return true;
};

// ---------------------------------------------------------------------------
// SVG sanitisation
// ---------------------------------------------------------------------------

const SVG_NS = 'http://www.w3.org/2000/svg';

const FORBIDDEN_ELEMENTS = new Set([
  'script',
  'style',
  'foreignobject',
  'iframe',
  'embed',
  'object',
  'link',
  'meta',
  'base',
  'handler',
  'listener',
  'set',
  'animate',
  'animatetransform',
  'animatemotion'
]);

/** Local attribute names that can execute or fetch. */
const URL_ATTRIBUTES = new Set(['href', 'src', 'from', 'to', 'values']);

const DANGEROUS_STYLE_RE = /url\s*\(|expression\s*\(|@import|\\/i;

const isSafeSvgInternalUrl = (value: string): boolean => {
  const trimmed = value.trim().toLowerCase();
  // Internal references and non-SVG inline raster images only. No javascript:, no network.
  if (trimmed.startsWith('#')) return true;
  if (trimmed.startsWith('data:image/')) {
    return !trimmed.includes('svg');
  }
  return false;
};

const getLocalName = (name: string, localName?: string | null): string => {
  if (localName) return localName.toLowerCase();
  const idx = name.indexOf(':');
  return (idx >= 0 ? name.slice(idx + 1) : name).toLowerCase();
};

const sanitizeElementAttributes = (el: Element): void => {
  for (const attr of Array.from(el.attributes)) {
    const local = getLocalName(attr.name, attr.localName);
    const full = attr.name.toLowerCase();

    // Strip inline event handlers regardless of prefix (e.g. onload, x:onload).
    if (local.startsWith('on') || full.startsWith('on')) {
      el.removeAttribute(attr.name);
      continue;
    }

    // Strip dangerous URL attributes regardless of XML namespace prefix (e.g. xlink:href, x:href).
    if (URL_ATTRIBUTES.has(local) && !isSafeSvgInternalUrl(attr.value)) {
      el.removeAttribute(attr.name);
      continue;
    }

    if (local === 'style' && DANGEROUS_STYLE_RE.test(attr.value)) {
      el.removeAttribute(attr.name);
    }
  }
};

/**
 * Strip scripting from an SVG document. Imported icons are persisted inside
 * the diagram and travel with it to other users, so an unsanitised upload is
 * a stored-XSS vector for anyone who opens the file.
 *
 * Uses XML localName + namespaceURI checks to prevent XML namespace prefix
 * bypasses (e.g. `<s:script xmlns:s="...">` or `x:href="javascript:..."`).
 *
 * Returns null when the input is not parseable as SVG.
 */
export const sanitizeSvg = (svgText: string): string | null => {
  if (typeof DOMParser === 'undefined') return null;

  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  if (doc.getElementsByTagName('parsererror').length > 0) return null;

  const root = doc.documentElement;
  if (!root || getLocalName(root.nodeName, root.localName) !== 'svg') return null;
  if (root.namespaceURI && root.namespaceURI !== SVG_NS) return null;

  const walk = (node: Element): void => {
    // Iterate over a copy: we mutate the tree as we go.
    for (const child of Array.from(node.children)) {
      const tag = getLocalName(child.nodeName, child.localName);

      // Block non-SVG namespace elements (e.g. XHTML <h:script> / <h:iframe>).
      if (child.namespaceURI && child.namespaceURI !== SVG_NS) {
        child.remove();
        continue;
      }

      if (FORBIDDEN_ELEMENTS.has(tag)) {
        child.remove();
        continue;
      }

      sanitizeElementAttributes(child);
      walk(child);
    }
  };

  sanitizeElementAttributes(root);
  walk(root);

  return new XMLSerializer().serializeToString(root);
};

/**
 * Turn a sanitised SVG string into a data URL.
 * Uses encodeURIComponent rather than btoa so non-Latin1 content survives.
 */
export const svgToDataUrl = (svgText: string): string => {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
};

const SAFE_RASTER_DATA_URL_RE =
  /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i;
const SVG_DATA_URL_RE = /^data:image\/svg\+xml([^,]*),([\s\S]*)$/i;

/**
 * Validate and sanitize an icon URL carried inside an imported diagram file.
 * Re-sanitizes inline `data:image/svg+xml` payloads and rejects active/untrusted schemes.
 */
export const sanitizeIconUrl = (rawUrl: unknown): string => {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Allow safe same-origin relative paths (reject protocol-relative `//evil.com`).
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  // Allow raster data URLs (base64 encoded).
  if (SAFE_RASTER_DATA_URL_RE.test(trimmed)) {
    return trimmed;
  }

  // Re-sanitize inline SVG data URLs before persisting/rendering.
  const svgMatch = SVG_DATA_URL_RE.exec(trimmed);
  if (svgMatch) {
    const meta = svgMatch[1].toLowerCase();
    const body = svgMatch[2];
    try {
      const decoded = meta.includes(';base64')
        ? typeof atob === 'function'
          ? atob(body.replace(/\s+/g, ''))
          : Buffer.from(body.replace(/\s+/g, ''), 'base64').toString('utf8')
        : decodeURIComponent(body);
      const cleaned = sanitizeSvg(decoded);
      return cleaned ? svgToDataUrl(cleaned) : '';
    } catch {
      return '';
    }
  }

  // Allow HTTPS icon URLs only (no javascript:, vbscript:, data:text/html, http:, file:).
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }

  return '';
};

/** Parse a diagram file without ever throwing, sanitizing untrusted icon URLs. */
export const parseModelFile = (raw: string): ParseResult<any> => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return {
      ok: false,
      reason: 'malformed-json',
      detail: err instanceof Error ? err.message : 'Could not parse JSON'
    };
  }

  if (!isModelShaped(parsed)) {
    return {
      ok: false,
      reason: 'not-a-model',
      detail:
        'The file does not look like a FossFLOW diagram (missing or invalid "items"/"views").'
    };
  }

  const model = parsed as Record<string, any>;
  if (Array.isArray(model.icons)) {
    model.icons = model.icons.map((icon: Record<string, unknown>) => ({
      ...icon,
      url: sanitizeIconUrl(icon.url)
    }));
  }

  return { ok: true, value: model };
};
