
import { useMemo, useState } from 'react';
import { Hero } from '../components/menu/Hero';
import { CategoryBar } from '../components/menu/CategoryBar';
import { MenuSection } from '../components/menu/MenuSection';
import { MenuItemCard } from '../components/menu/MenuItemCard';
import { categories } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useScrollSpy } from '../hooks';

export function HomePage() {
  const [query, setQuery] = useState('');
  const { products, menuStatus } = useCart();

  const ids = useMemo(
    () => categories.map((category) => category.id),
    []
  );
  const activeId = useScrollSpy(ids);

  const trimmed = query.trim();
  const searching = trimmed.length > 0;

  const results = useMemo(() => {
    if (!searching) return [];

    return products.filter(
      (item) =>
        item.name.includes(trimmed) ||
        item.description.includes(trimmed)
    );
  }, [products, searching, trimmed]);

  return (
    <>
      <Hero />

      <CategoryBar
        activeId={activeId}
        query={query}
        onQueryChange={setQuery}
      />

      <div className="container">
        {menuStatus === 'loading' ? (
          <p>در حال بارگذاری منو...</p>
        ) : menuStatus === 'error' ? (
          <p>خطا در بارگذاری منو. لطفاً صفحه را دوباره بارگذاری کنید.</p>
        ) : products.length === 0 ? (
          <p>در حال حاضر محصولی در منو وجود ندارد.</p>
        ) : searching ? (
          results.length > 0 ? (
            <section className="menu-section" aria-label="نتایج جست‌وجو">
              <div className="menu-section__head">
                <div>
                  <h2 className="menu-section__title">
                    <span className="menu-section__emoji" aria-hidden="true">
                      🔍
                    </span>
                    نتایج «{trimmed}»
                  </h2>
                  <p className="menu-section__subtitle">
                    هرچه پیدا شد، همین‌جاست. برای دیدن همه‌ی منو جست‌وجو را پاک کنید.
                  </p>
                </div>
              </div>

              <div className="menu-grid">
                {results.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <div className="empty-state__emoji" aria-hidden="true">
                🔍
              </div>
              <h2 className="empty-state__title">چیزی پیدا نشد</h2>
              <p className="menu-section__subtitle">
                با واژه‌ی دیگری امتحان کنید؛ مثلاً «لاته» یا «کیک».
              </p>
            </div>
          )
        ) : (
          categories.map((category) => (
            <MenuSection
              key={category.id}
              category={category}
              items={products.filter(
                (item) => item.categoryId === category.id
              )}
            />
          ))
        )}
      </div>
    </>
  );
}
