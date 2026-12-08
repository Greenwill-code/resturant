import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import type { Dish } from '../data/menu';

export default function MenuCard({ dish, index }: { dish: Dish; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
    el.style.setProperty('--shine-x', `${(px + 0.5) * 100}%`);
    el.style.setProperty('--shine-y', `${(py + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.12 }}
    >
      <div
        ref={ref}
        className="menu-card"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="menu-card-media">
          <img src={dish.image} alt={dish.name} loading="lazy" />
          <span className="menu-card-cat">{dish.category}</span>
          {dish.popular && (
            <span className="popular-badge">
              <Flame size={12} /> Popular
            </span>
          )}
        </div>
        <div className="menu-card-body">
          <div className="menu-card-row">
            <h3>{dish.name}</h3>
            <span className="menu-price">₹{dish.price.toLocaleString('en-IN')}</span>
          </div>
          <p>{dish.description}</p>
        </div>
      </div>
    </motion.div>
  );
}
