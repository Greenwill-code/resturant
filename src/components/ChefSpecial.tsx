import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, Clock } from 'lucide-react';

const SPECIAL_IMG =
  'https://images.pexels.com/photos/24186308/pexels-photo-24186308.jpeg?auto=compress&cs=tinysrgb&w=1200';
const DETAIL_IMG =
  'https://images.pexels.com/photos/36430149/pexels-photo-36430149.jpeg?auto=compress&cs=tinysrgb&w=520';

export default function ChefSpecial() {
  const rootRef = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.special-img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      );
      gsap.utils.toArray<HTMLElement>('.special-reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="special" ref={rootRef} className="section special">
      <div className="container special-grid">
        <div className="special-media">
          <div className="special-img-wrap">
            <img
              className="special-img"
              src={SPECIAL_IMG}
              alt="Chef's special — farm egg dish with fresh greens on a black plate"
              loading="lazy"
              style={{ width: '100%', height: '112%', objectFit: 'cover' }}
            />
          </div>
          <div
            className="special-detail"
            style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(212,162,78,.35)', boxShadow: 'var(--shadow-lux)' }}
          >
            <img src={DETAIL_IMG} alt="Chef finishing the special dish" loading="lazy" style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }} />
          </div>
        </div>

        <div className="special-copy">
          <p className="eyebrow special-reveal">
            <Award size={14} /> Chef's Special
          </p>
          <h2 className="section-title special-reveal" style={{ marginTop: 20 }}>
            The Golden <em>Hearth Egg</em>
          </h2>
          <p className="section-lede special-reveal">
            Our most requested creation — a slow-cooked farm egg nestled over smoked heirloom
            greens, finished tableside with brown-butter hollandaise and edible flowers. Available
            this season only.
          </p>
          <p className="special-reveal" style={{ marginTop: 18, color: 'var(--text-muted)' }}>
            Paired beautifully with our smoked rosemary sour, it captures everything Sable &amp;
            Smoke stands for: fire, patience, and a little theatre at the table.
          </p>

          <div className="special-reveal" style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 30 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--gold-bright)' }}>
              ₹1,250
            </span>
            <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: '.85rem', color: 'var(--text-muted)' }}>
              <Clock size={14} /> Limited seasonal release
            </span>
          </div>

          <motion.a
            href="#contact"
            className="btn btn-gold special-reveal"
            style={{ marginTop: 30 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Discover More <ArrowRight size={16} />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
