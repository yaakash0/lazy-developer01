import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../../data/siteData';
import devconnectImg from '../../assets/portfolio-devconnect.png';
import afterlifeImg  from '../../assets/portfolio-afterlife-ai.png';
import tasksphereImg from '../../assets/portfolio-tasksphere.png';
import restaurantImg from '../../assets/portfolio-restaurant.png';
import './Portfolio.css';

const IMAGES = {
  'devconnect':    devconnectImg,
  'afterlife-ai':  afterlifeImg,
  'tasksphere':    tasksphereImg,
  'restaurant-mgmt': restaurantImg,
};

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="port-section ld-section ld-section--light" id="portfolio" ref={ref} aria-labelledby="port-heading">
      <div className="ld-container">
        <div className="ld-section-header">
          <motion.span className="ld-eyebrow" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            Portfolio
          </motion.span>
          <motion.h2 className="ld-h2" id="port-heading" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
            Work We're <span className="ld-h2-gradient">Proud Of</span>
          </motion.h2>
          <motion.p className="ld-subtitle" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.18 }}>
            Real products, real impact. Each project is a story of collaboration, craft, and execution.
          </motion.p>
        </div>

        <div className="port-grid">
          {portfolioData.map((proj, i) => (
            <motion.article
              key={proj.id}
              className="port-card"
              style={{ '--proj-color': proj.color }}
              id={`portfolio-${proj.id}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Image */}
              <div className="port-card__img-wrap">
                <img
                  src={IMAGES[proj.id]}
                  alt={`${proj.title} project screenshot`}
                  className="port-card__img"
                  loading="lazy"
                />
                <div className="port-card__img-overlay" aria-hidden="true" />
                <span className="port-card__category">{proj.category}</span>
              </div>

              {/* Content */}
              <div className="port-card__body">
                <h3 className="port-card__title">{proj.title}</h3>
                <p className="port-card__desc">{proj.desc}</p>

                {/* Tech stack */}
                <div className="port-card__stack" aria-label="Technology stack">
                  {proj.stack.map((t) => (
                    <span key={t} className="port-card__tech">{t}</span>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="port-card__cta"
                  id={`portfolio-cta-${proj.id}`}
                  aria-label={`View case study for ${proj.title}`}
                >
                  <span>View Case Study</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
