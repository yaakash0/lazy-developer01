import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HeartPulse, Landmark, BookOpen, Home, Truck, ShoppingBag,
} from 'lucide-react';
import { industriesData } from '../../data/siteData';
import './Industries.css';

const ICONS = { HeartPulse, Landmark, BookOpen, Home, Truck, ShoppingBag };

export default function Industries() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="ind-section ld-section ld-section--light" id="industries" ref={ref} aria-labelledby="ind-heading">
      <div className="ld-container">
        <div className="ld-section-header">
          <motion.span className="ld-eyebrow" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            Industries
          </motion.span>
          <motion.h2 className="ld-h2" id="ind-heading" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
            Serving <span className="ld-h2-gradient">Every Vertical</span>
          </motion.h2>
          <motion.p className="ld-subtitle" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.18 }}>
            Deep domain expertise across six high-impact industries — we speak your language.
          </motion.p>
        </div>

        <div className="ind-grid">
          {industriesData.map((item, i) => {
            const Icon = ICONS[item.icon] || HeartPulse;
            return (
              <motion.article
                key={item.title}
                className="ind-card"
                style={{ '--ind-color': item.color }}
                id={`industry-${item.title.toLowerCase().replace(' ', '-')}`}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <div className="ind-card__icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <h3 className="ind-card__title">{item.title}</h3>
                <p className="ind-card__desc">{item.desc}</p>
                <div className="ind-card__glow" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
