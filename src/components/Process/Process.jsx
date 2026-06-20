import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, Map, Pen, Code2, TestTube2, Rocket } from 'lucide-react';
import { processData } from '../../data/siteData';
import './Process.css';

const ICONS = { Search, Map, Pen, Code2, TestTube2, Rocket };

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="proc-section ld-section ld-section--gray" id="process" ref={ref} aria-labelledby="proc-heading">
      <div className="ld-container">
        <div className="ld-section-header">
          <motion.span className="ld-eyebrow" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>
            How We Work
          </motion.span>
          <motion.h2 className="ld-h2" id="proc-heading" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
            Our <span className="ld-h2-gradient">6-Step Process</span>
          </motion.h2>
          <motion.p className="ld-subtitle" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.18 }}>
            A proven, transparent methodology that turns your vision into a market-ready product.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="proc-timeline">
          {/* Connecting line */}
          <div className="proc-line" aria-hidden="true">
            <motion.div
              className="proc-line-fill"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="proc-steps">
            {processData.map((item, i) => {
              const Icon = ICONS[item.icon] || Rocket;
              return (
                <motion.div
                  key={item.step}
                  className="proc-step"
                  id={`process-step-${item.step}`}
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                >
                  {/* Node */}
                  <div className="proc-step__node" aria-hidden="true">
                    <div className="proc-step__circle">
                      <Icon size={18} strokeWidth={2} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="proc-step__card">
                    <span className="proc-step__num">{item.step}</span>
                    <h3 className="proc-step__title">{item.title}</h3>
                    <p className="proc-step__desc">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
