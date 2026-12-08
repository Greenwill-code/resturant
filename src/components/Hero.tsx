import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Star, UtensilsCrossed, Wine, ArrowRight } from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/24289213/pexels-photo-24289213.jpeg?auto=compress&cs=tinysrgb&w=1100';
const FLOAT_PASTA =
  'https://images.pexels.com/photos/8588500/pexels-photo-8588500.jpeg?auto=compress&cs=tinysrgb&w=420';
const FLOAT_COCKTAIL =
  'https://images.pexels.com/photos/29748124/pexels-photo-29748124.jpeg?auto=compress&cs=tinysrgb&w=320';

const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.25 + i * 0.14 },
  }),
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const tiltX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const driftX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const driftY = useTransform(sy, [-0.5, 0.5], [-16, 16]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my, reduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero grain"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background:
          'radial-gradient(1100px 600px at 78% 30%, rgba(212,162,78,.14), transparent 60%), radial-gradient(900px 700px at 12% 85%, rgba(120,80,30,.12), transparent 55%), var(--ink)',
        paddingTop: 120,
        paddingBottom: 60,
      }}
    >
      {/* decorative rings */}
      <div aria-hidden className="hero-ring hero-ring--1" />
      <div aria-hidden className="hero-ring hero-ring--2" />
      <motion.div
        aria-hidden
        className="hero-glow"
        style={{ x: driftX, y: driftY }}
      />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="eyebrow">
            Experience the Art of Fine Dining
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            style={{ marginTop: 26, fontSize: 'clamp(2.6rem, 6vw, 4.6rem)', color: 'var(--cream)' }}
          >
            Where Every Bite
            <br />
            Becomes a <em className="gold-em">Memory.</em>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            style={{
              marginTop: 26,
              maxWidth: 520,
              fontSize: '1.05rem',
              color: 'var(--text-muted)',
            }}
          >
            Step into a world of candlelit tables and open-flame kitchens. Our chefs craft
            seasonal menus from the finest ingredients — every plate a quiet masterpiece, every
            evening a story worth retelling.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 38 }}
          >
            <motion.a
              href="#menu"
              className="btn btn-gold"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Our Menu <ArrowRight size={16} />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-ghost"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Reserve a Table
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            style={{ display: 'flex', gap: 34, marginTop: 54, flexWrap: 'wrap' }}
          >
            {[
              { icon: <Star size={17} />, text: 'Michelin Guide 2025' },
              { icon: <UtensilsCrossed size={17} />, text: '25+ Signature Dishes' },
              { icon: <Wine size={17} />, text: '400+ Wine Cellar' },
            ].map((b) => (
              <span
                key={b.text}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '.82rem',
                  letterSpacing: '.08em',
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ color: 'var(--gold)' }}>{b.icon}</span>
                {b.text}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="hero-visual" style={{ perspective: 1200 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            style={{ position: 'relative', transformStyle: 'preserve-3d' }}
          >
            <motion.div
              style={{
                rotateX: reduced ? 0 : tiltX,
                rotateY: reduced ? 0 : tiltY,
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                style={{
                  borderRadius: '46% 54% 52% 48% / 52% 46% 54% 48%',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-lux)',
                  border: '1px solid rgba(212,162,78,.28)',
                }}
              >
                <img
                  src={HERO_IMG}
                  alt="Signature seafood dish plated with foam and microgreens"
                  style={{ width: '100%', aspectRatio: '4/4.6', objectFit: 'cover' }}
                  loading="eager"
                />
              </div>

              {/* floating pasta orb */}
              <motion.div
                className="float-item float-item--pasta"
                style={{ x: reduced ? 0 : driftX, y: reduced ? 0 : driftY, position: 'absolute' }}
                animate={reduced ? {} : { rotate: [0, 5, 0], y: [0, -14, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={FLOAT_PASTA} alt="Shrimp fettuccine dish" loading="lazy" />
              </motion.div>

              {/* floating cocktail orb */}
              <motion.div
                className="float-item float-item--cocktail"
                style={{ x: reduced ? 0 : driftX, y: reduced ? 0 : driftY, position: 'absolute' }}
                animate={reduced ? {} : { rotate: [0, -6, 0], y: [0, 12, 0] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <img src={FLOAT_COCKTAIL} alt="Smoked rosemary cocktail" loading="lazy" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          translateX: '-50%',
          color: 'var(--text-muted)',
        }}
      >
        <motion.span
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ display: 'inline-block' }}
        >
          <svg width="22" height="34" viewBox="0 0 22 34" fill="none">
            <rect x="1" y="1" width="20" height="32" rx="10" stroke="currentColor" strokeWidth="1.5" opacity=".5" />
            <circle cx="11" cy="11" r="3" fill="var(--gold)" />
          </svg>
        </motion.span>
      </motion.a>
    </section>
  );
}
