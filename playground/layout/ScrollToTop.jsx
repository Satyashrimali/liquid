import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** Scrolls to the top whenever the route changes. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 }); // braces: scrollTo returns a Promise in newer Chrome, which must not be returned
  }, [pathname]);
  return null;
}
