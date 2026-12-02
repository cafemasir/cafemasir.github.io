import { useContent } from '../../data/catalog';
import { defaultFields } from '../../data/site';
import cakePhoto from '../../pics/cake.webp';
import lattePhoto from '../../pics/OIP.webp';
import pastaPhoto from '../../pics/palfredo.webp';
import { useScrollToSection } from '../../hooks';
import type { PublicMenu } from '../../data/menu';
import { toPersianDigits } from '../../lib/format';
import { ItemImage } from '../ui/ItemImage';
import { Icon } from '../ui/Icon';

export function Hero({ menu, showPhotos }: { menu?: PublicMenu; showPhotos: boolean }) {
  const { fields, images } = useContent();
  const scrollTo = useScrollToSection();
  const firstCategory = menu?.categories[0];

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <span className="hero__eyebrow">
            <Icon name="cup" size={14} strokeWidth={2} />
            {fields.slogan}
          </span>

          <h1 className="hero__title">
            {fields.headline.split('\n').map((line, index) => (
              <span key={index}>{index > 0 && <br />}{line}</span>
            ))}{' '}<em>{fields.headlineAccent}</em>
          </h1>

          {fields.welcome !== defaultFields.welcome && <p className="page-head__text">{fields.welcome}</p>}
          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--ghost"
              disabled={!firstCategory}
              onClick={() => firstCategory && scrollTo(firstCategory.id)}
            >
              دیدن منو
              <Icon name="arrow-left" size={17} />
            </button>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <span className="hero__meta-value">{menu ? toPersianDigits(menu.products.length) : '–'}</span>
              <span className="hero__meta-label">آیتم در منو</span>
            </div>
            <div className="hero__meta-item">
              <span className="hero__meta-value">{menu ? toPersianDigits(menu.categories.length) : '–'}</span>
              <span className="hero__meta-label">دسته‌بندی</span>
            </div>
            <div className="hero__meta-item">
              <span className="hero__meta-value">{fields.prep}</span>
              <span className="hero__meta-label">دقیقه میانگین آماده‌سازی</span>
            </div>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__art-main">
            <ItemImage
              src={showPhotos ? (images.heroMain || pastaPhoto) : ''}
              alt={fields.heroMainAlt}
              emoji=""
            />
          </div>
          <div className="hero__art-small">
            <ItemImage
              src={showPhotos ? (images.heroSmall || lattePhoto) : ''}
              alt={fields.heroSmallAlt}
              emoji="☕"
            />
          </div>
          <div className="hero__stamp" aria-hidden="true">
            <ItemImage
              src={showPhotos ? (images.heroStamp || cakePhoto) : ''}
              alt={fields.heroStampAlt}
              emoji=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
