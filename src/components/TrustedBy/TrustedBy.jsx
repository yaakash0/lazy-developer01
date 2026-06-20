import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { trustedByData } from '../../data/siteData';
import './TrustedBy.css';

/* Letter-based monogram logos with brand colors */
function LogoMark({ company }) {
  return (
    <div
      className="trusted-logo-mark"
      style={{ '--brand-color': company.color }}
      aria-label={company.name}
    >
      <span className="trusted-logo-text">{company.name}</span>
    </div>
  );
}

export default function TrustedBy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  /* duplicate list for seamless infinite scroll */
  const doubled = [...trustedByData, ...trustedByData];

  return (
    <section className="trusted-section ld-section ld-section--light" ref={ref} id="trusted-by" aria-label="Trusted by companies">
      <div className="ld-container">
        {/* Header */}
        <motion.div
          className="trusted-header"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <p className="trusted-label">Trusted by startups and enterprises worldwide</p>
        </motion.div>

        {/* Infinite scroll track */}
        <div className="trusted-track-wrap" aria-hidden="true">
          <div className="trusted-fade-left" />
          <div className="trusted-fade-right" />
          <div className="trusted-track">
            <div className="trusted-list">
              {doubled.map((co, i) => (
                <LogoMark key={`${co.id}-${i}`} company={co} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
