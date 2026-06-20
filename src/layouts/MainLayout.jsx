import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';

export default function MainLayout() {
  const { pathname } = useLocation();

  /* Scroll to top on every route change */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <Navbar />
      <Outlet />
      {/* Footer will be added here later */}
    </>
  );
}
