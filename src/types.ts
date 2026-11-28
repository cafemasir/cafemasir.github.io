/** تایپ‌های مشترک کل پروژه */

export interface Category {
  id: string;
  title: string;
  /** توضیح کوتاه زیر عنوان دسته */
  subtitle: string;
  /** ایموجی برای حالت جایگزین تصویر / تزئین */
  emoji: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** قیمت به تومان */
  price: number;
  categoryId: string;
  image: string;
  /** ایموجی جایگزین در صورت لود نشدن تصویر */
  emoji: string;
  /** برچسب کوچک روی کارت */
  badge?: 'پرفروش' | 'جدید' | 'ویژه' | 'گیاهی';
  /** مواد اصلی، برای نمایش در دراور */
  notes?: string;
}

/** نوع سفارش */
export type OrderType = 'dine-in' | 'takeaway';

/** سبد خرید: شناسه آیتم → تعداد */
export type CartItems = Record<string, number>;

export interface CartLine {
  item: MenuItem;
  qty: number;
  lineTotal: number;
}
