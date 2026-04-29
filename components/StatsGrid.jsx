'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BarChart3, Hash } from 'lucide-react';

const S = `
.stats-section {
  max-width: 1100px;
  margin: 0 auto 40px;
  padding: 0 24px;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.stat-card {
  position: relative;
  padding: 24px;
  border-radius: 20px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  text-align: center;
  overflow: hidden;
  transition: all 0.3s;
}
.stat-card:hover {
  border-color: rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  transform: translateY(-2px);
}
.stat-card-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px;
}
.stat-card-icon svg {
  width: 20px;
  height: 20px;
}
.stat-card-val {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 1;
  margin-bottom: 6px;
  font-variant-numeric: tabular-nums;
}
.stat-card-label {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  font-weight: 500;
}
.stat-card-glow {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 60px;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.12;
}
@media (max-width: 640px) {
  .stats-grid { grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .stat-card { padding: 16px 12px; }
  .stat-card-val { font-size: 26px; }
  .stat-card-icon { width: 36px; height: 36px; margin-bottom: 10px; }
}
`;

function AnimatedCounter({ target, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const STATS = [
  { icon: Hash, label: 'পরীক্ষা দিয়েছি', value: 7, suffix: '', color: '#6366f1' },
  { icon: BarChart3, label: 'গড় স্কোর', value: 74, suffix: '%', color: '#06d6a0' },
  { icon: Award, label: 'লিডারবোর্ড', value: 5, suffix: '', prefix: '#', color: '#f59e0b' },
];

export default function StatsGrid() {
  return (
    <>
      <style>{S}</style>
      <div className="stats-section">
        <div className="stats-grid">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                className="stat-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  className="stat-card-icon"
                  style={{ background: stat.color + '18', color: stat.color }}
                >
                  <Icon />
                </div>
                <div className="stat-card-val" style={{ color: stat.color }}>
                  {stat.prefix || ''}<AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-card-label bn">{stat.label}</div>
                <div className="stat-card-glow" style={{ background: stat.color }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
}
