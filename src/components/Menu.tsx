import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, MENU_ITEMS } from '../data/menu';
import MenuCard from './MenuCard';

export default function Menu() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>('All');
  const items = active === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((d) => d.category === active);

  return (
    <section id="menu" className="section menu grain">
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 500px at 15% 10%, rgba(212,162,78,.07), transparent 60%), radial-gradient(800px 600px at 90% 90%, rgba(120,80,30,.08), transparent 55%)',
          pointerEvents: 'none',
        }}
      />
      <div className="container" style={{ position: 'relative' }}>
        <div className="menu-head">
          <div>
            <p className="eyebrow">Taste The Craft</p>
            <h2 className="section-title" style={{ marginTop: 18 }}>
              Our <em>Signature</em> Menu
            </h2>
            <p className="section-lede">
              A curated journey through fire, smoke and seasoning — each dish plated to be
              remembered long after the last bite.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`filter-btn${active === cat ? ' is-active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
              {active === cat && (
                <motion.span
                  layoutId="filter-pill"
                  className="filter-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <motion.div layout className="menu-grid">
          <AnimatePresence mode="popLayout">
            {items.map((dish, i) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <MenuCard dish={dish} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p style={{ textAlign: 'center', marginTop: 44, color: 'var(--text-muted)', fontSize: '.9rem' }}>
          Prices are inclusive of all taxes. A seasonal tasting menu is available on request.
        </p>
      </div>
    </section>
  );
}
