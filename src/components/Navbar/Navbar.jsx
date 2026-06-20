import { NavLink, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Code2 } from 'lucide-react';
import { navItems, ctaButton } from '../../data/navData';
import './Navbar.css';

/* ─── Framer Motion Variants ─── */
const mobileMenuVariants = {
  closed: {
    clipPath: 'circle(0% at calc(100% - 44px) 45px)',
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
  open: {
    clipPath: 'circle(150% at calc(100% - 44px) 45px)',
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

const mobileLinkVariants = {
  closed: { opacity: 0, x: 40 },
  open: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.15 + i * 0.06, duration: 0.35, ease: 'easeOut' },
  }),
};

const mobileCTAVariants = {
  closed: { opacity: 0, y: 20 },
  open: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + navItems.length * 0.06 + 0.1, duration: 0.35 },
  },
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  /* ─── Close menu on route change ─── */
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  /* ─── Toggle body scroll lock ─── */
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [isMenuOpen]);

  /* ─── Shadow on scroll ─── */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ─── Close menu on Escape ─── */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isMenuOpen) setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <header
      ref={navRef}
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
      role="banner"
    >
      <nav className="navbar__inner container" aria-label="Main navigation">
        {/* ─── Logo ─── */}
        <Link to="/" className="navbar__logo" aria-label="Lazy Developer — Home">
          <span className="navbar__logo-icon">
            <Code2 size={28} strokeWidth={2.5} />
          </span>
          <span className="navbar__logo-text">
            <span className="navbar__logo-lazy">Lazy</span>
            <span className="navbar__logo-dev">Developer</span>
          </span>
        </Link>

        {/* ─── Desktop Links ─── */}
        <ul className="navbar__links" role="menubar">
          {navItems.map((item) => (
            <li key={item.id} role="none">
              <NavLink
                to={item.path}
                id={item.id}
                role="menuitem"
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
                end={item.path === '/'}
              >
                {item.label}
                <span className="navbar__link-indicator" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ─── Desktop CTA ─── */}
        <Link to={ctaButton.path} className="navbar__cta" id="navbar-cta">
          <span>{ctaButton.label}</span>
          <ArrowRight size={16} className="navbar__cta-arrow" />
        </Link>

        {/* ─── Hamburger Toggle ─── */}
        <button
          className={`navbar__hamburger ${isMenuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </nav>

      {/* ─── Mobile Menu ─── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="navbar__mobile"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="navbar__mobile-inner">
              {/* Close button */}
              <button
                className="navbar__mobile-close"
                onClick={toggleMenu}
                aria-label="Close menu"
              >
                <X size={28} />
              </button>

              {/* Mobile Links */}
              <ul className="navbar__mobile-links">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    custom={index}
                    variants={mobileLinkVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                      }
                      onClick={toggleMenu}
                      end={item.path === '/'}
                    >
                      <span className="navbar__mobile-link-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="navbar__mobile-link-label">{item.label}</span>
                      <ArrowRight size={18} className="navbar__mobile-link-arrow" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              {/* Mobile CTA */}
              <motion.div
                className="navbar__mobile-cta-wrap"
                variants={mobileCTAVariants}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <Link
                  to={ctaButton.path}
                  className="navbar__mobile-cta"
                  onClick={toggleMenu}
                >
                  <span>{ctaButton.label}</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>

              {/* Mobile Footer Info */}
              <motion.div
                className="navbar__mobile-footer"
                variants={mobileCTAVariants}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <p className="navbar__mobile-email">hello@lazydeveloper.com</p>
                <p className="navbar__mobile-tagline">Building Tomorrow's Software Today</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
