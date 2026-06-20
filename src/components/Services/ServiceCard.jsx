import { motion } from 'framer-motion';
import {
  Brain,
  Globe,
  Smartphone,
  LayoutDashboard,
  Palette,
  Cloud,
  GitBranch,
  GraduationCap,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import './ServiceCard.css';

/* ─── Icon map ─── */
const ICONS = {
  Brain,
  Globe,
  Smartphone,
  LayoutDashboard,
  Palette,
  Cloud,
  GitBranch,
  GraduationCap,
};

/* ─── Card animation variants ─── */
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/**
 * ServiceCard — Reusable card component for a single service.
 *
 * @param {Object}  service  - Service data object from servicesData.js
 * @param {number}  index    - Card index for staggered animation delay
 */
export default function ServiceCard({ service, index }) {
  const Icon = ICONS[service.icon];

  return (
    <motion.article
      className="service-card"
      id={`service-card-${service.id}`}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover="hover"
      aria-label={`${service.title} service`}
      style={{
        '--card-accent': service.accent,
        '--card-accent-light': service.accentLight,
        '--card-gradient': service.gradient,
      }}
    >
      {/* ─── Badge ─── */}
      {service.badge && (
        <span className="service-card__badge" aria-label={`${service.badge} badge`}>
          {service.badge}
        </span>
      )}

      {/* ─── Top: Icon + Arrow ─── */}
      <div className="service-card__top">
        <div className="service-card__icon-wrap" aria-hidden="true">
          <div className="service-card__icon-bg" />
          {Icon && <Icon size={26} className="service-card__icon" strokeWidth={1.8} />}
        </div>

        <motion.div
          className="service-card__arrow"
          aria-hidden="true"
          variants={{ hover: { x: 4, y: -4, opacity: 1 } }}
          initial={{ opacity: 0.4 }}
          transition={{ duration: 0.25 }}
        >
          <ArrowUpRight size={18} />
        </motion.div>
      </div>

      {/* ─── Content ─── */}
      <div className="service-card__body">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>
      </div>

      {/* ─── Features list ─── */}
      <ul className="service-card__features" aria-label={`${service.title} features`}>
        {service.features.map((feat) => (
          <li key={feat} className="service-card__feature">
            <CheckCircle2 size={13} className="service-card__feature-icon" aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      {/* ─── Hover gradient reveal bar ─── */}
      <motion.div
        className="service-card__bar"
        aria-hidden="true"
        variants={{ hover: { scaleX: 1 } }}
        initial={{ scaleX: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ─── Hover glow overlay ─── */}
      <div className="service-card__glow" aria-hidden="true" />
    </motion.article>
  );
}
