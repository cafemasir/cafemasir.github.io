import { useState } from 'react';
import type { MenuItem } from '../../types';
import { ItemImage } from '../ui/ItemImage';
import { formatPrice } from '../../lib/format';

export function MenuItemCard({ item, showPhotos }: { item: MenuItem; showPhotos: boolean }) {
  const [failedImage, setFailedImage] = useState<string>();
  const showImage = showPhotos && !!item.image && failedImage !== item.image;
  const badge = item.badge && (
    <span className={`card__badge${item.badge === 'گیاهی' ? ' card__badge--vegan' : ''}`}>
      {item.badge}
    </span>
  );

  return (
    <article className={showImage ? 'card' : 'card card--text-only'}>
      {showImage && (
        <div className="card__media">
          <ItemImage
            src={item.image}
            alt={item.name}
            emoji={item.emoji}
            className="card__img"
            onError={() => setFailedImage(item.image)}
            responsive
          />
          {badge}
        </div>
      )}

      <div className="card__body">
        {!showImage && badge}
        <h3 className="card__title">{item.name}</h3>
        <p className="card__desc">{item.description}</p>

        <div className="card__foot">
          <span className="card__price">{formatPrice(item.price)}</span>
        </div>
      </div>
    </article>
  );
}
