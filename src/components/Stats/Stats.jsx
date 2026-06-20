import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket, Users, Building2, Headphones } from 'lucide-react';
import { statsData } from '../../data/siteData';
import './Stats.css';

const ICONS = { Rocket, Users, Building2, HeadphonesIcon: Headphones };

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

function StatCard({ stat, index, triggered }) {
  const Icon = ICONS[stat.icon] || Rocket;
  const count = useCountUp(stat.value, 1800, triggered);

  return (
    <motion.div
      className="stat-card"
      style={{ '--stat-color': stat.color }}
      initial={{ opacity: 0, y: 40 }}
      animate={triggered ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      id={`stat-card-${stat.id}`}
    >
      <div className="stat-card__icon-wrap" aria-hidden="true">
        <Icon size={24} strokeWidth={1.8} />
      </div>
      <div className="stat-card__body">
        <div className="stat-card__value" aria-label={`${count}${stat.suffix}`}>
          <span className="stat-card__number">{count}</span>
          <span className="stat-card__suffix">{stat.suffix}</span>
        </div>
        <p className="stat-card__label">{stat.label}</p>
      </div>
      <div className="stat-card__glow" aria-hidden="true" />
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="stats-section ld-section ld-section--gray" ref={ref} id="statistics" aria-label="Company statistics">
      <div className="ld-container">
        <div className="stats-grid" role="list" aria-label="Statistics">
          {statsData.map((stat, i) => (
            <div key={stat.id} role="listitem">
              <StatCard stat={stat} index={i} triggered={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
