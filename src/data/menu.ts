import { defaultFields, readContent, type SiteContent } from './site';
import type { Category, MenuItem } from '../types';

// Keep the familiar artwork for names in older Café Masir catalogs.
const categoryIcons: Record<string, string> = {
  'قهوه گرم': '☕', 'قهوه سرد': '🧊', 'نوشیدنی گرم': '☕', 'نوشیدنی سرد': '🍹',
  'چای و دمنوش': '🍵', 'کیک و دسر': '🍰', 'غذا': '🥪', 'سیب‌زمینی': '🍟',
};
const emoji = (title: string) => Object.prototype.hasOwnProperty.call(categoryIcons, title)
  ? categoryIcons[title] : '🍽️';

interface CategoryRecord {
  id: number;
  name: string;
  description: string;
  active: boolean;
  position: number;
}

function isCategory(value: unknown): value is CategoryRecord {
  if (!value || typeof value !== 'object') return false;
  const { id, name, description, active, position } = value as CategoryRecord;
  return Number.isSafeInteger(id) && id > 0 && typeof name === 'string' && !!name.trim() &&
    typeof description === 'string' && typeof active === 'boolean' &&
    Number.isSafeInteger(position) && position >= 0;
}

interface ProductRecord {
  id: number;
  name: string;
  price: number;
  category: string;
  categoryId?: number;
  photo: string | null;
  description?: string;
}

export interface PublicMenu {
  revision: string;
  content: SiteContent;
  categories: Category[];
  products: MenuItem[];
}

function isProduct(item: unknown): item is ProductRecord {
  if (!item || typeof item !== 'object') return false;
  const { id, name, price, category, photo } = item as ProductRecord;
  return Number.isSafeInteger(id) && id > 0 && typeof name === 'string' && !!name.trim() &&
    Number.isSafeInteger(price) && price >= 0 && typeof category === 'string' && !!category.trim() &&
    (photo === null || (typeof photo === 'string' && /^[a-f0-9]{64}$/.test(photo)));
}

export async function loadMenu(signal: AbortSignal): Promise<PublicMenu> {
  const response = await fetch(`${import.meta.env.BASE_URL}catalog/menu.json`, {
    cache: 'no-store', signal,
  });
  if (!response.ok) throw new Error('Menu unavailable');
  const data = await response.json();
  if (data?.schema !== 1 || !/^[a-f0-9]{64}$/.test(data.revision) ||
      !Array.isArray(data.products) || !data.products.every(isProduct) ||
      new Set(data.products.map((item: ProductRecord) => item.id)).size !== data.products.length) {
    throw new Error('Invalid menu');
  }
  const records = data.products as ProductRecord[];
  const content = readContent(data.content);
  let categories: Category[];
  let byProduct: (record: ProductRecord) => Category | undefined;
  if (data.categories !== undefined) {
    if (!Array.isArray(data.categories) || !data.categories.every(isCategory) ||
        new Set(data.categories.map((row: CategoryRecord) => row.id)).size !== data.categories.length ||
        records.some(record => !Number.isSafeInteger(record.categoryId))) {
      throw new Error('Invalid menu categories');
    }
    const source = data.categories as CategoryRecord[];
    const knownIds = new Set(source.map(row => row.id));
    if (records.some(record => !knownIds.has(record.categoryId!))) throw new Error('Unknown product category');
    const used = new Set(records.map(record => record.categoryId));
    categories = source.filter(row => row.active && used.has(row.id))
      .sort((a, b) => a.position - b.position || a.id - b.id)
      .map(row => ({ id: 'category-' + row.id, title: row.name, subtitle: row.description, emoji: emoji(row.name) }));
    const byId = new Map(categories.map(category => [category.id, category]));
    byProduct = record => byId.get('category-' + record.categoryId);
  } else {
    const used = new Set(records.map(record => record.category));
    const known = Object.keys(defaultFields).filter(key => key.startsWith('categoryTitle:'))
      .map(key => key.slice('categoryTitle:'.length)).filter(name => used.delete(name));
    const byTitle = new Map([...known, ...used].map((title, index) => [title, {
      id: 'category-' + index,
      title: content.fields[`categoryTitle:${title}`] || title,
      subtitle: content.fields[`categoryText:${title}`] ?? '',
      emoji: emoji(title),
    }]));
    categories = [...byTitle.values()];
    byProduct = record => byTitle.get(record.category);
  }

  const products = records.flatMap((record): MenuItem[] => {
    const category = byProduct(record);
    if (!category) return [];
    return [{
      id: String(record.id), name: record.name, price: record.price, description: typeof record.description === 'string' ? record.description.slice(0, 1000) : '',
      categoryId: category.id, emoji: category.emoji,
      image: record.photo ? `${import.meta.env.BASE_URL}catalog/photos/${record.photo}.webp` : '',
    }];
  });
  return { revision: data.revision, categories, products, content };
}
