import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck, Zap, Users, TrendingUp, Headphones, Award, ArrowRight,
} from 'lucide-react';
import { whyChooseData } from '../../data/siteData';
import teamImg from '../../assets/why-choose-team.png';
import './WhyChooseUs.css';

const ICONS = { ShieldCheck, Zap, Users, TrendingUp, HeadphonesIcon: Headphones, Award };

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="why-section ld-section ld-section--light" id="why-choose-us" ref={ref} aria-labelledby="why-heading">
      <div className="ld-container why-container">

        {/* ── Left: Image ── */}
        <motion.div
          className="why-image-col"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="why-image-wrap">
            <img src={teamImg} alt="Expert software development team collaborating" className="why-image" loading="lazy" />
            {/* Floating badge */}
            <div className="why-float-badge" aria-label="Best Software Company 2026">
              <span className="why-float-badge__icon">🏆</span>
              <div>
                <p className="why-float-badge__title">Best Software Co.</p>
                <p className="why-float-badge__year">2026 Award</p>
              </div>
            </div>
            <div className="why-image-dots" aria-hidden="true" />
          </div>
        </motion.div>

        {/* ── Right: Reasons ── */}
        <div className="why-content-col">
          <motion.div
            className="ld-section-header"
            style={{ textAlign: 'left', margin: '0 0 2.5rem' }}
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.span className="ld-eyebrow" variants={fadeUp}>Why Choose Us</motion.span>
            <motion.h2 className="ld-h2" id="why-heading" variants={fadeUp}>
              The Team Behind <span className="ld-h2-gradient">Every Success</span>
            </motion.h2>
            <motion.p className="ld-subtitle" variants={fadeUp}>
              We combine technical excellence with business acumen to deliver software that drives real growth.
            </motion.p>
          </motion.div>

          <motion.ul
            className="why-reasons"
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {whyChooseData.map((item) => {
              const Icon = ICONS[item.icon] || ShieldCheck;
              return (
                <motion.li key={item.title} className="why-reason" variants={fadeUp}>
                  <div className="why-reason__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <div className="why-reason__text">
                    <h3 className="why-reason__title">{item.title}</h3>
                    <p className="why-reason__desc">{item.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.45 }}
          >
            <a href="/contact" className="ld-btn ld-btn--primary" id="why-cta-btn">
              Start Your Project <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
