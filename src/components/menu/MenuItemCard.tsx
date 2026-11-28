import type { MenuItem } from '../../types';
import { ItemImage } from '../ui/ItemImage';
import { formatPrice } from '../../lib/format';


export function MenuItemCard({ item, showPhotos }: { item: MenuItem; showPhotos: boolean }) {

  return (
    <article className="card">
      <div className="card__media">
        <ItemImage src={showPhotos ? item.image : ''} alt={item.name} emoji={item.emoji} className="card__img" responsive />
        {item.badge && (
          <span className={`card__badge${item.badge === 'گیاهی' ? ' card__badge--vegan' : ''}`}>
            {item.badge}
          </span>
        )}
      </div>

      <div className="card__body">
        <h3 className="card__title">{item.name}</h3>
        <p className="card__desc">{item.description}</p>

        <div className="card__foot">
          <span className="card__price">
            {formatPrice(item.price)}
          </span>

        </div>
      </div>
    </article>
  );
}
