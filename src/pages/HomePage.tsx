
import { useEffect, useMemo, useState } from 'react';
import { Hero } from '../components/menu/Hero';
import { CategoryBar } from '../components/menu/CategoryBar';
import { MenuSection } from '../components/menu/MenuSection';
import { MenuItemCard } from '../components/menu/MenuItemCard';
import type { PublicMenu } from '../data/menu';
import { useCatalog, useContent } from '../data/catalog';
import { useScrollSpy } from '../hooks';

function Menu({ menu, failed, showPhotos }: {
  menu?: PublicMenu;
  failed: boolean;
  showPhotos: boolean;
}) {
  const [query, setQuery] = useState('');
  const { fields } = useContent();

  const ids = useMemo(() => menu?.categories.map(({ id }) => id) ?? [], [menu]);
  const activeId = useScrollSpy(ids);

  const trimmed = query.trim();
  const searching = trimmed.length > 0;

  const results = useMemo(() => {
    if (!searching || !menu) return [];

    return menu.products.filter(
      (item) =>
        item.name.includes(trimmed) ||
        item.description.includes(trimmed)
    );
  }, [menu, searching, trimmed]);

  return (
    <>
      <Hero menu={menu} showPhotos={showPhotos} />

      {!!menu?.categories.length && <CategoryBar
        categories={menu.categories}
        activeId={activeId}
        query={query}
        onQueryChange={setQuery}
      />}

      <div className="container">
        {fields.menuTitle && <h2 className="menu-section__title">{fields.menuTitle}</h2>}
        {fields.menuDescription && <p className="menu-section__subtitle">{fields.menuDescription}</p>}
        {!menu ? (
          <p role="status">{failed ? 'منو در دسترس نیست؛ دوباره تلاش می‌کنیم.' : 'در حال دریافت منو…'}</p>
        ) : menu.products.length === 0 ? (
          <p>منو به‌زودی در دسترس خواهد بود.</p>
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
                  <MenuItemCard key={item.id} item={item} showPhotos={showPhotos} />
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
          menu.categories.map((category) => (
            <MenuSection
              key={category.id}
              category={category}
              showPhotos={showPhotos}
              items={menu.products.filter(
                (item) => item.categoryId === category.id
              )}
            />
          ))
        )}
      </div>
    </>
  );
}

export function HomePage() {
  const { menu, failed } = useCatalog();
  const [photoRevision, setPhotoRevision] = useState<string>();

  const revision = menu?.revision;
  useEffect(() => {
    if (!revision) return;
    let imageFrame = 0;
    const textFrame = requestAnimationFrame(() => {
      imageFrame = requestAnimationFrame(() => setPhotoRevision(revision));
    });
    return () => {
      cancelAnimationFrame(textFrame);
      cancelAnimationFrame(imageFrame);
    };
  }, [revision]);

  return <Menu menu={menu} failed={failed} showPhotos={!!revision && photoRevision === revision} />;
}
