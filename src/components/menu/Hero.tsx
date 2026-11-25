import cakePhoto from '../../pics/cake.webp';
import lattePhoto from '../../pics/OIP.webp';
import pastaPhoto from '../../pics/palfredo.webp';
import { useScrollToSection } from '../../hooks';
import { useCart } from '../../context/CartContext';
import { categories } from '../../data/menu';
import { toPersianDigits } from '../../lib/format';
import { ItemImage } from '../ui/ItemImage';
import { Icon } from '../ui/Icon';

export function Hero() {
  const { products, menuStatus } = useCart();
  const scrollTo = useScrollToSection();
  const firstCategory = categories.find(({ id }) => products.some((item) => item.categoryId === id));

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <span className="hero__eyebrow">
            <Icon name="cup" size={14} strokeWidth={2} />
          هر مسیر، جایی برای مکث دارد
          </span>

          <h1 className="hero__title">
         مسیر را
            <br />
          قبل رسیدن<br/> به مقصد <em>زیبا کنیم... </em>
          </h1>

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
              <span className="hero__meta-value">{menuStatus === 'ready' ? toPersianDigits(products.length) : '–'}</span>
              <span className="hero__meta-label">آیتم در منو</span>
            </div>
            <div className="hero__meta-item">
              <span className="hero__meta-value">۸</span>
              <span className="hero__meta-label">دسته‌بندی</span>
            </div>
            <div className="hero__meta-item">
              <span className="hero__meta-value">۱۵-۲۵</span>
              <span className="hero__meta-label">دقیقه میانگین آماده‌سازی</span>
            </div>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__art-main">
            <ItemImage
              src={pastaPhoto}
              alt="پاستا آلفردو نمای نزدیک"
              emoji=""
              loading="eager"
            />
          </div>
          <div className="hero__art-small">
            <ItemImage
              src={lattePhoto}
              alt="فنجان لاته با لاته‌آرت روی میز چوبی"
              emoji="☕"
              loading="eager"
            />
          </div>
          <div className="hero__stamp" aria-hidden="true">
            <ItemImage
              src={cakePhoto}
              alt="کیک تازه"
              emoji=""
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
