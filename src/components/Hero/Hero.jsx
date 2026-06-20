import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, Users, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroTeam from '../../assets/hero-team.png';
import './Hero.css';

/* ─── Framer Motion Variants ─── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardFloat1 = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 0.8, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const cardFloat2 = {
  hidden: { opacity: 0, scale: 0.8, y: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 1.0, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const cardFloat3 = {
  hidden: { opacity: 0, scale: 0.8, x: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { delay: 1.15, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="hero" id="hero" aria-label="Hero section" ref={ref}>
      {/* ─── Background Decorations ─── */}
      <div className="hero__bg" aria-hidden="true">
        <motion.div
          className="hero__blob hero__blob--1"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero__blob hero__blob--2"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <div className="hero__grid" />
        <div className="hero__radial" />
      </div>

      <div className="container hero__container">
        {/* ════════ LEFT SIDE ════════ */}
        <motion.div
          className="hero__left"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Badge */}
          <motion.div className="hero__badge" variants={fadeUp} id="hero-badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <Sparkles size={14} className="hero__badge-icon" aria-hidden="true" />
            <span>AI-Powered Software Solutions</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 className="hero__headline" variants={fadeUp} id="hero-headline">
            Transform Ideas Into
            <span className="hero__headline-gradient"> Powerful </span>
            Digital Products
          </motion.h1>

          {/* Subheadline */}
          <motion.p className="hero__subheadline" variants={fadeUp} id="hero-subheadline">
            We help startups and enterprises build&nbsp;<strong>AI systems</strong>,
            web applications, mobile apps, and cloud solutions.
          </motion.p>

          {/* Trust chips */}
          <motion.ul className="hero__trust" variants={fadeUp} aria-label="Key features">
            {['Custom AI Development', 'Scalable Architecture', 'End-to-End Delivery'].map(
              (item) => (
                <li key={item} className="hero__trust-item">
                  <CheckCircle2 size={15} className="hero__trust-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              )
            )}
          </motion.ul>

          {/* CTA Buttons */}
          <motion.div className="hero__ctas" variants={fadeUp}>
            <Link to="/contact" className="hero__btn hero__btn--primary" id="hero-cta-primary">
              <span>Get Free Consultation</span>
              <ArrowRight size={17} className="hero__btn-arrow" aria-hidden="true" />
            </Link>
            <Link to="/portfolio" className="hero__btn hero__btn--secondary" id="hero-cta-secondary">
              <span>View Portfolio</span>
            </Link>
          </motion.div>

          {/* Social proof bar */}
          <motion.div className="hero__social-proof" variants={fadeIn}>
            <div className="hero__avatars" aria-hidden="true">
              {['#2563EB', '#10B981', '#F59E0B', '#8B5CF6'].map((color, i) => (
                <span
                  key={i}
                  className="hero__avatar"
                  style={{ background: color, zIndex: 4 - i }}
                />
              ))}
            </div>
            <p className="hero__social-text">
              Trusted by <strong>50+ companies</strong> worldwide
            </p>
          </motion.div>
        </motion.div>

        {/* ════════ RIGHT SIDE ════════ */}
        <motion.div
          className="hero__right"
          variants={slideRight}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Image wrapper */}
          <div className="hero__image-wrapper">
            <div className="hero__image-glow" aria-hidden="true" />
            <img
              src={heroTeam}
              alt="Modern software development team collaborating"
              className="hero__image"
              loading="eager"
              width="560"
              height="540"
            />
            <div className="hero__image-overlay" aria-hidden="true" />

            {/* ── Floating Card 1 — Projects ── */}
            <motion.div
              className="hero__card hero__card--projects"
              variants={cardFloat1}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              id="hero-card-projects"
              aria-label="100+ projects completed"
            >
              <motion.div
                className="hero__card-inner"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="hero__card-icon hero__card-icon--blue">
                  <Code2 size={18} />
                </div>
                <div className="hero__card-content">
                  <span className="hero__card-number">100+</span>
                  <span className="hero__card-label">Projects</span>
                </div>
                <div className="hero__card-badge">✓</div>
              </motion.div>
            </motion.div>

            {/* ── Floating Card 2 — Clients ── */}
            <motion.div
              className="hero__card hero__card--clients"
              variants={cardFloat2}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              id="hero-card-clients"
              aria-label="50+ satisfied clients"
            >
              <motion.div
                className="hero__card-inner"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <div className="hero__card-icon hero__card-icon--green">
                  <Users size={18} />
                </div>
                <div className="hero__card-content">
                  <span className="hero__card-number">50+</span>
                  <span className="hero__card-label">Clients</span>
                </div>
                <div className="hero__card-stars" aria-hidden="true">★★★★★</div>
              </motion.div>
            </motion.div>

            {/* ── Floating Card 3 — AI ── */}
            <motion.div
              className="hero__card hero__card--ai"
              variants={cardFloat3}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              id="hero-card-ai"
              aria-label="AI Development services"
            >
              <motion.div
                className="hero__card-inner"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              >
                <div className="hero__card-icon hero__card-icon--purple">
                  <Sparkles size={18} />
                </div>
                <div className="hero__card-content">
                  <span className="hero__card-label hero__card-label--large">AI Development</span>
                  <span className="hero__card-sublabel">Powered by GPT-4</span>
                </div>
                <span className="hero__card-live" aria-hidden="true">
                  <span className="hero__card-live-dot" />
                  Live
                </span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* ─── Bottom wave ─── */}
      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="var(--color-bg-light)"
          />
        </svg>
      </div>
    </section>
  );
}
