import defaults from './default-content.json';

export type Fields = Record<string, string>;
export type SiteContent = { fields: Fields; images: Record<string, string> };
export const defaultFields: Fields = defaults;
const slots = new Set(['logo', 'heroMain', 'heroSmall', 'heroStamp', 'about']);
const digits = '۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩';

export function safeHttps(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function phoneHref(value: string) {
  const cleaned = value.replace(/[۰-۹٠-٩]/g, digit => String(digits.indexOf(digit) % 10)).replace(/[ ()-]/g, '');
  return /^\+?\d{3,20}$/.test(cleaned) ? `tel:${cleaned}` : '';
}

export function emailHref(value: string) {
  return /^[\w.+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value) ? `mailto:${value}` : '';
}

export const splitRows = (value: string, count: number) => value.split('\n').map(line =>
  line.split('|').map(cell => cell.trim())).filter(cells => cells.length === count && cells.every(Boolean));

export const paragraphs = (value: string) => value.split(/\n\s*\n/).map(line => line.trim()).filter(Boolean);

export function readContent(value: unknown): SiteContent {
  const result: SiteContent = { fields: { ...defaultFields }, images: {} };
  if (!value || typeof value !== 'object') return result;
  const { fields, images } = value as { fields?: unknown; images?: unknown };
  if (fields && typeof fields === 'object' && !Array.isArray(fields)) {
    for (const [key, text] of Object.entries(fields).slice(0, 200)) {
      if ((Object.prototype.hasOwnProperty.call(defaults, key) || /^category(?:Title|Text):.{1,100}$/.test(key))
          && typeof text === 'string' && text.length <= 12000) {
        result.fields[key] = text;
      }
    }
  }
  if (images && typeof images === 'object' && !Array.isArray(images)) {
    for (const [slot, digest] of Object.entries(images)) {
      if (slots.has(slot) && typeof digest === 'string' && /^[a-f0-9]{64}$/.test(digest)) {
        result.images[slot] = `${import.meta.env.BASE_URL}catalog/photos/${digest}.webp`;
      }
    }
  }
  return result;
}
