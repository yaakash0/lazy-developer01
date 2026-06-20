import { useState, useEffect } from 'react';
import {
  Code2,
  Search,
  Menu,
  X,
  Award,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import heroOffice from '../../assets/hero-office.png';
import './PremiumHero.css';

/* ────────────────────────────────────────────
   LEFT BRANDING SECTION
   ──────────────────────────────────────────── */
function BrandingSection() {
  return (
    <div
      id="premium-branding"
      className="
        premium-branding
        absolute top-6 left-6
        bg-white
        flex items-center gap-6
        px-8 py-5
        z-[100]
        select-none
      "
      style={{ borderRadius: '0 0 32px 0' }}
      aria-label="Lazy Developer branding"
    >
      {/* ── Company Logo ── */}
      <div
        className="
          flex items-center justify-center
          w-14 h-14
          bg-[#2563EB]
          text-white
          flex-shrink-0
        "
        style={{ borderRadius: '16px' }}
        aria-hidden="true"
      >
        <Code2 size={28} strokeWidth={2.5} />
      </div>

      {/* ── Company Name ── */}
      <div
        className="flex flex-col leading-none"
        aria-label="Lazy Developer"
      >
        <span
          className="text-[#2563EB] tracking-[6px] uppercase"
          style={{ fontSize: '14px', fontWeight: 600 }}
        >
          LAZY
        </span>
        <span
          className="text-[#111827] tracking-tight"
          style={{ fontSize: '42px', fontWeight: 800, lineHeight: 1 }}
        >
          DEVELOPER
        </span>
      </div>

      {/* ── Vertical Divider ── */}
      <div
        className="hidden lg:block w-px bg-[#E5E7EB] flex-shrink-0"
        style={{ height: '48px' }}
        aria-hidden="true"
      />

      {/* ── Achievement Badge ── */}
      <div
        className="hidden lg:flex items-center gap-3"
        id="premium-badge"
        aria-label="Best Software Company 2026"
      >
        <div
          className="
            w-11 h-11 rounded-full
            border-2 border-[#2563EB]
            flex items-center justify-center
            flex-shrink-0
          "
          aria-hidden="true"
        >
          <Award size={18} className="text-[#2563EB]" />
        </div>
        <div className="flex flex-col" style={{ fontSize: '12px', fontWeight: 600 }}>
          <span className="text-[#111827] uppercase tracking-wider leading-tight">
            BEST SOFTWARE
          </span>
          <span className="text-[#111827] uppercase tracking-wider leading-tight">
            COMPANY 2026
          </span>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   RIGHT ACTION SECTION
   ──────────────────────────────────────────── */
function ActionSection({ menuOpen, setMenuOpen }) {
  return (
    <div
      id="premium-actions"
      className="
        absolute top-6 right-6
        flex items-center gap-6
        z-[100]
      "
      aria-label="Navigation actions"
    >
      {/* Search */}
      <button
        className="hidden md:flex text-white hover:text-white/70 transition-colors duration-200 p-1"
        aria-label="Search"
        id="premium-search-btn"
      >
        <Search size={28} strokeWidth={1.8} />
      </button>

      {/* Hamburger / Close */}
      <button
        className="text-white hover:text-white/70 transition-colors duration-200 p-1"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="premium-mobile-drawer"
        id="premium-menu-btn"
        onClick={() => setMenuOpen((p) => !p)}
      >
        {menuOpen
          ? <X size={32} strokeWidth={1.8} />
          : <Menu size={32} strokeWidth={1.8} />
        }
      </button>

      {/* Register CTA */}
      <button
        id="premium-register-btn"
        className="
          hidden sm:flex items-center gap-2
          bg-[#111827] text-white font-semibold
          hover:bg-[#1F2937]
          transition-all duration-200
          px-[42px]
          whitespace-nowrap
          group
        "
        style={{ height: '68px', borderRadius: '999px' }}
        aria-label="Register — Get started"
      >
        <span>Register</span>
        <ChevronRight
          size={16}
          className="opacity-60 group-hover:translate-x-0.5 transition-transform"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

/* ────────────────────────────────────────────
   MOBILE DRAWER
   ──────────────────────────────────────────── */
function MobileDrawer({ open, onClose }) {
  // lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = ['Services', 'Portfolio', 'About', 'Careers', 'Contact'];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 bg-black/60 backdrop-blur-sm
          transition-opacity duration-300
          z-[90]
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <nav
        id="premium-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`
          fixed top-0 right-0 h-full w-80 max-w-full
          bg-[#111827] text-white
          flex flex-col
          z-[110]
          transform transition-transform duration-400 ease-in-out
          ${open ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 bg-[#2563EB] rounded-xl flex items-center justify-center"
              aria-hidden="true"
            >
              <Code2 size={18} strokeWidth={2.5} />
            </div>
            <span className="font-bold tracking-tight">Lazy Developer</span>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors p-1"
            aria-label="Close navigation"
          >
            <X size={24} />
          </button>
        </div>

        {/* Nav links */}
        <ul className="flex flex-col gap-1 p-6 flex-1">
          {links.map((link, i) => (
            <li key={link}>
              <a
                href={`/${link.toLowerCase()}`}
                className="
                  flex items-center justify-between
                  py-4 px-4
                  rounded-xl
                  text-white/80 hover:text-white hover:bg-white/8
                  font-medium text-lg
                  transition-all duration-200
                  group
                "
                onClick={onClose}
              >
                <span>
                  <span className="text-white/30 text-sm mr-3 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {link}
                </span>
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-60 transition-opacity" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {/* Drawer footer */}
        <div className="p-6 border-t border-white/10">
          <button
            className="
              w-full flex items-center justify-center gap-2
              bg-[#2563EB] text-white font-semibold
              py-4 rounded-2xl
              hover:bg-blue-700 transition-colors duration-200
            "
          >
            Get Free Consultation
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <p className="text-center text-white/30 text-xs mt-4">
            hello@lazydeveloper.com
          </p>
        </div>
      </nav>
    </>
  );
}

/* ────────────────────────────────────────────
   FLOATING PROMO CARD
   ──────────────────────────────────────────── */
function PromoCard() {
  return (
    <div
      id="premium-promo-card"
      className="
        absolute bottom-[60px] right-[60px]
        bg-white
        p-10
        shadow-promo
        max-sm:left-4 max-sm:right-4 max-sm:bottom-6
        md:w-[620px]
        w-[calc(100%-2rem)]
      "
      style={{
        borderRadius: '48px 48px 0 48px',
        boxShadow: '0 20px 60px rgba(0,0,0,.15)',
      }}
      aria-label="New AI Division Launch announcement"
    >
      {/* Tag pill */}
      <div className="flex items-center gap-2 mb-5">
        <span
          className="
            inline-flex items-center gap-1.5
            text-xs font-bold uppercase tracking-widest
            text-[#2563EB]
            bg-blue-50
            px-3 py-1.5
            rounded-full
          "
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse"
            aria-hidden="true"
          />
          New Launch
        </span>
      </div>

      <div className="flex items-end justify-between gap-6">
        {/* Text content */}
        <div className="flex flex-col gap-3 flex-1 min-w-0">
          <h2
            className="text-[#111827] leading-tight"
            style={{ fontSize: 'clamp(22px, 2.8vw, 32px)', fontWeight: 800 }}
          >
            New AI Division Launch
          </h2>
          <p
            className="text-[#6B7280] leading-relaxed"
            style={{ fontSize: 'clamp(13px, 1.2vw, 16px)' }}
          >
            We help companies build AI systems and software products.
            From idea to enterprise scale — end to end.
          </p>

          {/* Metrics row */}
          <div className="flex items-center gap-6 pt-2">
            {[
              { value: '100+', label: 'Projects' },
              { value: '50+',  label: 'Clients' },
              { value: '5★',   label: 'Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span className="text-[#111827] font-bold text-lg leading-none">{value}</span>
                <span className="text-[#9CA3AF] text-xs mt-0.5">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Arrow CTA button */}
        <button
          id="premium-promo-btn"
          className="
            flex-shrink-0
            flex items-center justify-center
            w-16 h-16
            text-white
            transition-all duration-300
            hover:scale-110 hover:shadow-xl
            group
          "
          style={{ borderRadius: '999px', background: '#A58C72' }}
          aria-label="Learn more about our AI Division"
        >
          <ArrowUpRight
            size={26}
            strokeWidth={2}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   HERO CONTENT (Headline)
   ──────────────────────────────────────────── */
function HeroContent() {
  return (
    <div
      id="premium-hero-content"
      className="
        absolute bottom-[140px] left-[90px]
        max-w-[700px]
        max-md:left-6 max-md:right-6 max-md:bottom-[320px]
        max-md:text-center max-md:max-w-none
        max-sm:bottom-[360px]
      "
      aria-label="Headline: Work Better, Together"
    >
      {/* Eyebrow text */}
      <p
        className="
          text-white/70 font-semibold tracking-[4px] uppercase mb-4
          text-sm
          max-md:text-xs max-md:justify-center max-md:flex
        "
      >
        Enterprise Software Agency
      </p>

      {/* Main headline */}
      <h1
        className="text-white font-black leading-[0.95] tracking-tighter"
        style={{ fontSize: 'clamp(72px, 8vw, 140px)' }}
      >
        WORK
        <br />
        BETTER,
        <br />
        <span
          className="relative inline-block"
          style={{
            WebkitTextStroke: '2px rgba(255,255,255,0.9)',
            WebkitTextFillColor: 'transparent',
          }}
        >
          TOGETHER
        </span>
      </h1>

      {/* Scroll indicator */}
      <div
        className="
          flex items-center gap-3 mt-8
          max-md:justify-center
        "
        aria-hidden="true"
      >
        <div className="w-10 h-px bg-white/40" />
        <span className="text-white/50 text-xs tracking-widest uppercase">
          Scroll to explore
        </span>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   ROOT COMPONENT — PremiumHero
   ──────────────────────────────────────────── */
export default function PremiumHero() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="premium-hero-root" id="premium-hero-root">
      {/* ══════════ HERO SECTION ══════════ */}
      <section
        id="premium-hero"
        className="relative overflow-hidden"
        aria-labelledby="premium-hero-content"
        style={{
          height: '100vh',
          minHeight: '900px',
          backgroundImage: `url(${heroOffice})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 1,
        }}
      >
        {/* Cinematic gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,.52) 0%, rgba(0,0,0,.18) 60%, rgba(0,0,0,.08) 100%)',
            zIndex: 2,
          }}
          aria-hidden="true"
        />

        {/* Bottom fade for smooth section transition */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.25))',
            zIndex: 3,
          }}
          aria-hidden="true"
        />

        {/* ── Navbar Layer ── z-index: 100 */}
        <div style={{ zIndex: 100 }}>
          <BrandingSection />
          <ActionSection menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>

        {/* ── Hero Content ── */}
        <div style={{ zIndex: 10 }}>
          <HeroContent />
        </div>

        {/* ── Promo Card ── */}
        <div style={{ zIndex: 10 }}>
          <PromoCard />
        </div>
      </section>

      {/* ── Mobile Drawer (outside hero so it overlays all) ── */}
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
