import { useEffect, useState } from 'react';

export type Route =
  | { kind: 'home' }
  | { kind: 'domain'; id: string }
  | { kind: 'resource'; domainId: string; resourceId: string };

function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '');
  if (clean.startsWith('d/')) {
    const parts = clean.slice(2).split('/').filter(Boolean);
    if (parts.length >= 2) {
      return { kind: 'resource', domainId: parts[0], resourceId: parts[1] };
    }
    if (parts.length === 1) {
      return { kind: 'domain', id: parts[0] };
    }
  }
  return { kind: 'home' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export const domainHref = (id: string) => `#/d/${id}`;
export const resourceHref = (domainId: string, resourceId: string) =>
  `#/d/${domainId}/${resourceId}`;
