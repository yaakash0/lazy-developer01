import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

/**
 * PremiumHeroLayout — Layout for the home page.
 * No standard Navbar — the premium floating navbar lives inside PremiumHero itself.
 * The hero image extends edge-to-edge behind the navbar overlays.
 */
export default function PremiumHeroLayout() {
  const { pathname } = useLocation();

  /* Scroll to top on route change */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      {/* No <Navbar /> here — it floats inside PremiumHero */}
      <Outlet />
      {/* Footer will be added here later */}
    </>
  );
}
