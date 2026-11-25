
export interface PosProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  available: boolean;
  photo?: string | null;
}

interface PosMenu {
  products: PosProduct[];
}

const isLiveMenu = import.meta.env.MODE === 'pages';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');

export async function loadPosMenu(signal?: AbortSignal): Promise<PosProduct[]> {
  const response = await fetch(
    isLiveMenu
      ? `${supabaseUrl}/rest/v1/cafe_menu?id=eq.1&select=products`
      : `${import.meta.env.BASE_URL}menu.json`,
    {
      cache: 'no-store',
      signal,
      ...(isLiveMenu ? { headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY } } : {}),
    },
  );

  if (!response.ok) {
    throw new Error('Failed to load CafePOS menu');
  }

  const data: PosMenu | PosMenu[] = await response.json();
  const menu = Array.isArray(data) ? data[0] : data;
  return (menu?.products ?? []).filter((product) => product.available);
}

import type { CategoryId } from '../types';

export function mapPosCategory(category: string): CategoryId {
  const categoryMap: Record<string, CategoryId> = {
    'قهوه گرم': 'hot-coffee',
    'قهوه سرد': 'cold-coffee',
    'نوشیدنی گرم': 'hot-drinks',
    'سیب‌زمینی': 'fries',
    'نوشیدنی سرد': 'cold-drinks',
    'چای و دمنوش': 'tea',
    'کیک و دسر': 'dessert',
    'سایر': 'hot-drinks',
    'غذا': 'food',
  };

  return categoryMap[category.trim()] ?? 'hot-drinks';
}

import type { MenuItem } from '../types';

export function convertPosProducts(
  products: PosProduct[],
  originalMenuItems: MenuItem[]
): MenuItem[] {
  return products.map((product) => {
    const original = originalMenuItems.find(
      (item) =>
        item.id.toLowerCase() === product.name.toLowerCase() ||
        item.name.toLowerCase() === product.name.toLowerCase()
    );

    return {
      id: String(product.id),
      name: product.name,
      price: product.price,
      categoryId: mapPosCategory(product.category),
      description: original?.description ?? '',
      image: isLiveMenu && product.photo && /^[a-f0-9]{64}$/.test(product.photo)
        ? `${supabaseUrl}/storage/v1/object/public/cafe-menu-photos/${product.photo}.jpg`
        : original?.image ?? '',
      emoji: original?.emoji ?? ({
        'hot-coffee': '☕',
        'cold-drinks': '🧊',
        'tea': '🍵',
        'dessert': '🍰',
        'food': '🍳',
        'hot-drinks': '☕',
        'cold-coffee': '🥤',
        'fries': '🍟',
        }[mapPosCategory(product.category)] ?? '☕'),
      ...(original?.badge ? { badge: original.badge } : {}),
      ...(original?.notes ? { notes: original.notes } : {}),
    };
  });
}
