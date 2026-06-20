import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bot, Database, Cpu, BrainCircuit, GraduationCap } from 'lucide-react';
import { rdData } from '../../data/siteData';
import './Research.css';

const ICONS = { Bot, Database, Cpu, BrainCircuit, GraduationCap };

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="rd-section ld-section ld-section--dark" id="research" ref={ref} aria-labelledby="rd-heading">
      {/* BG decorations */}
      <div className="rd-bg" aria-hidden="true">
        <div className="rd-blob rd-blob--1" />
        <div className="rd-blob rd-blob--2" />
        <div className="rd-grid" />
      </div>

      <div className="ld-container">
        {/* Header */}
        <div className="ld-section-header">
          <motion.span className="ld-eyebrow ld-eyebrow--dark" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            R&amp;D Division
          </motion.span>
          <motion.h2 className="ld-h2 ld-h2--dark" id="rd-heading" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
            Pushing the Frontier of <span className="ld-h2-gradient">Intelligent Software</span>
          </motion.h2>
          <motion.p className="ld-subtitle ld-subtitle--dark" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
            Our dedicated R&amp;D lab builds tomorrow's enterprise AI — turning bleeding-edge research into production-ready systems.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="rd-grid-cards">
          {rdData.map((item, i) => {
            const Icon = ICONS[item.icon] || Bot;
            return (
              <motion.article
                key={item.title}
                className="rd-card"
                id={`rd-card-${i}`}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <div className="rd-card__top">
                  <div className="rd-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className="rd-card__tag">{item.tag}</span>
                </div>
                <h3 className="rd-card__title">{item.title}</h3>
                <p className="rd-card__desc">{item.desc}</p>
                <div className="rd-card__bar" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
