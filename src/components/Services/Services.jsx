import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import ServiceCard from './ServiceCard';
import './Services.css';

/* ─── Section header variants ─── */
const headerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.4 });

  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      {/* ─── Background ─── */}
      <div className="services__bg" aria-hidden="true">
        <div className="services__bg-grid" />
        <div className="services__bg-blob services__bg-blob--1" />
        <div className="services__bg-blob services__bg-blob--2" />
      </div>

      <div className="container services__container">
        {/* ════════ Section Header ════════ */}
        <motion.div
          ref={headerRef}
          className="services__header"
          variants={headerVariants}
          initial="hidden"
          animate={isHeaderInView ? 'visible' : 'hidden'}
        >
          {/* Eyebrow */}
          <motion.div className="services__eyebrow" variants={fadeUp} id="services-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>What We Build</span>
          </motion.div>

          {/* Title */}
          <motion.h2
            className="services__title"
            variants={fadeUp}
            id="services-heading"
          >
            Our{' '}
            <span className="services__title-gradient">Services</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p className="services__subtitle" variants={fadeUp} id="services-subtitle">
            End-to-end software development services — from initial concept to production
            deployment and beyond.
          </motion.p>
        </motion.div>

        {/* ════════ Services Grid ════════ */}
        <div
          className="services__grid"
          role="list"
          aria-label="List of services"
        >
          {servicesData.map((service, index) => (
            <div key={service.id} role="listitem">
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>

        {/* ════════ Bottom CTA ════════ */}
        <motion.div
          className="services__cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="services__cta-text">
            Don't see what you need?{' '}
            <strong>We build custom solutions for unique problems.</strong>
          </p>
          <Link
            to="/contact"
            className="services__cta-btn"
            id="services-cta-btn"
            aria-label="Discuss your custom project"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
