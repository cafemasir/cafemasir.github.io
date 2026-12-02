import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadMenu, type PublicMenu } from './menu';
import { readContent } from './site';

const defaultContent = readContent(null);
const CatalogContext = createContext<{menu?: PublicMenu; failed: boolean}>({ failed: false });

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<PublicMenu>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let request: AbortController | undefined;
    async function refresh() {
      if (request || document.hidden) return;
      const active = new AbortController();
      request = active;
      const timeout = window.setTimeout(() => active.abort(), 10_000);
      try {
        const next = await loadMenu(active.signal);
        if (!disposed) {
          setMenu(current => current?.revision === next.revision ? current : next);
          setFailed(false);
        }
      } catch {
        if (!disposed) setFailed(true);
      } finally {
        window.clearTimeout(timeout);
        request = undefined;
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      disposed = true;
      request?.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    const fields = (menu?.content ?? defaultContent).fields;
    document.title = `${fields.name} | منو`;
    document.querySelector('meta[name=description]')?.setAttribute('content', fields.contactIntro);
    const icon = document.querySelector('link[rel=icon]');
    const logo = menu?.content.images.logo;
    icon?.setAttribute('href', logo ?? `${import.meta.env.BASE_URL}favicon.svg`);
    icon?.setAttribute('type', logo ? 'image/webp' : 'image/svg+xml');
  }, [menu]);

  return <CatalogContext.Provider value={{menu, failed}}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
export const useContent = () => useCatalog().menu?.content ?? defaultContent;
