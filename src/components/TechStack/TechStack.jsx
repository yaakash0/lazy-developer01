import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { techStackData } from '../../data/siteData';
import './TechStack.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="tech-section ld-section ld-section--gray" id="tech-stack" ref={ref} aria-labelledby="tech-heading">
      <div className="ld-container">
        {/* Header */}
        <div className="ld-section-header">
          <motion.span className="ld-eyebrow" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5 }}>
            Technology Stack
          </motion.span>
          <motion.h2 className="ld-h2" id="tech-heading" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: 0.1 }}>
            Built With <span className="ld-h2-gradient">World-Class Tools</span>
          </motion.h2>
          <motion.p className="ld-subtitle" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.18 }}>
            We choose best-in-class technologies for every layer of your stack — proven in production at scale.
          </motion.p>
        </div>

        {/* Categories */}
        <div className="tech-categories">
          {techStackData.map((cat, ci) => (
            <motion.div
              key={cat.category}
              className="tech-category"
              style={{ '--cat-color': cat.color }}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + ci * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="tech-category__header">
                <span className="tech-category__dot" aria-hidden="true" />
                <h3 className="tech-category__title">{cat.category}</h3>
              </div>
              <div className="tech-tags">
                {cat.techs.map((tech, ti) => (
                  <motion.span
                    key={tech}
                    className="tech-tag"
                    custom={ti}
                    variants={fadeUp}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    whileHover={{ scale: 1.05, transition: { duration: 0.15 } }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
