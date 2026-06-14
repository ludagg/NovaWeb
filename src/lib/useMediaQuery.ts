import { useEffect, useState } from 'react';

/** Subscribe to a CSS media query and re-render when it changes. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** True on small / coarse-pointer devices — used to gracefully degrade the 3D. */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 768px), (pointer: coarse)');
}
