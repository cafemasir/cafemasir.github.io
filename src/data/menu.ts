import { readContent, type SiteContent } from './site';
import type { Category, MenuItem } from '../types';

const knownCategories: Omit<Category, 'id'>[] = [
  { title: 'قهوه گرم', subtitle: 'اسپرسو و آیتم‌های دارای شیر', emoji: '☕' },
  { title: 'قهوه سرد', subtitle: 'اسپرسو و آیتم‌های دارای شیر', emoji: '🧊' },
  { title: 'نوشیدنی گرم', subtitle: 'برای روزهای سرد', emoji: '☕' },
  { title: 'نوشیدنی سرد', subtitle: 'برای روزهای گرم', emoji: '🍹' },
  { title: 'چای و دمنوش', subtitle: 'آرام و کم‌کافئین', emoji: '🍵' },
  { title: 'کیک و دسر', subtitle: 'شیرینی روز', emoji: '🍰' },
  { title: 'غذا', subtitle: 'آیتم‌های غذایی', emoji: '🥪' },
  { title: 'سیب‌زمینی', subtitle: 'پیش‌غذا', emoji: '🍟' },
  { title: 'سایر', subtitle: '', emoji: '🍽️' },
];

interface ProductRecord {
  id: number;
  name: string;
  price: number;
  category: string;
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
  const used = new Set(records.map(({ category }) => category));
  const known = knownCategories.filter(({ title }) => used.delete(title));
  const categories = [
    ...known, ...[...used].map(title => ({ title, subtitle: '', emoji: '🍽️' })),
  ].map((category, index) => ({
    ...category,
    sourceTitle: category.title,
    title: content.fields[`categoryTitle:${category.title}`] || category.title,
    subtitle: content.fields[`categoryText:${category.title}`] ?? category.subtitle,
    id: 'category-' + index,
  }));
  const byTitle = new Map(categories.map((category) => [category.sourceTitle, category]));

  const products = records.map((record): MenuItem => {
    const category = byTitle.get(record.category)!;
    return {
      id: String(record.id), name: record.name, price: record.price, description: typeof record.description === 'string' ? record.description.slice(0, 1000) : '',
      categoryId: category.id, emoji: category.emoji,
      image: record.photo ? `${import.meta.env.BASE_URL}catalog/photos/${record.photo}.webp` : '',
    };
  });
  return { revision: data.revision, categories, products, content };
}
