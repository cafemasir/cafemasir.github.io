import { categoryIconImage } from '../../data/category-icons';
import type { Category } from '../../types';

export function CategoryIcon({ category }: { category: Category }) {
  const image = categoryIconImage(category.title);
  return image
    ? <img className="category-icon-image" src={image} alt="" width="32" height="32" />
    : <>{category.emoji}</>;
}
