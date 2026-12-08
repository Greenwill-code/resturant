import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Flame, HeartHandshake } from 'lucide-react';

const INTERIOR =
  'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1200';
const CHEF =
  'https://images.pexels.com/photos/15671380/pexels-photo-15671380.jpeg?auto=compress&cs=tinysrgb&w=600';

const STATS = [
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: 25, suffix: '+', label: 'Signature Dishes' },
  { value: 5, suffix: 'K+', label: 'Happy Customers' },
];

const VALUES = [
  { icon: <Leaf size={20} />, title: 'Farm-Fresh Ingredients', text: 'Sourced daily from local growers and artisan producers.' },
  { icon: <Flame size={20} />, title: 'Fire & Smoke Craft', text: 'Open-flame cooking that deepens every natural flavour.' },
  { icon: <HeartHandshake size={20} />, title: 'Hospitality First', text: 'Warm, unhurried service that treats every guest as family.' },
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            delay: i * 0.12,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }
        );
      });

      gsap.fromTo(
        '.about-img-main',
        { clipPath: 'inset(12% 12% 12% 12% round 24px)', scale: 1.12 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          scale: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-media', start: 'top 75%' },
        }
      );

      gsap.fromTo(
        '.about-img-overlap',
        { y: 80, opacity: 0, rotate: 6 },
        {
          y: 0,
          opacity: 1,
          rotate: 4,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-media', start: 'top 65%' },
        }
      );

      gsap.utils.toArray<HTMLElement>('.stat-value').forEach((el) => {
        const target = Number(el.dataset.count ?? 0);
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => {
            el.textContent = String(Math.round(state.v));
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={rootRef} className="section about grain">
      <div className="container about-grid">
        <div className="about-media">
          <div
            className="about-img-main"
            style={{
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lux)',
            }}
          >
            <img
              src={INTERIOR}
              alt="Candlelit dining room at Sable & Smoke"
              loading="lazy"
              style={{ width: '100%', aspectRatio: '4/4.8', objectFit: 'cover' }}
            />
          </div>
          <div
            className="about-img-overlap"
            style={{
              borderRadius: 18,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lux)',
              border: '1px solid rgba(212,162,78,.35)',
            }}
          >
            <img
              src={CHEF}
              alt="Chef grating parmesan over a plated dish"
              loading="lazy"
              style={{ width: '100%', aspectRatio: '1/1.1', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow about-reveal">Our Story</p>
          <h2 className="section-title about-reveal" style={{ marginTop: 20 }}>
            A Passion for <em>Exceptional</em> Taste
          </h2>
          <p className="section-lede about-reveal" style={{ marginTop: 24 }}>
            Founded in 2015 in a former candle factory, Sable &amp; Smoke began as a twelve-seat
            chef's table. Today we serve a seasonal tasting menu built on one belief — that the
            finest meals are born from honest ingredients, patient technique, and fire.
          </p>
          <p className="about-reveal" style={{ marginTop: 18, color: 'var(--text-muted)' }}>
            Chef Aarav Menon's philosophy is simple: cook with the seasons, waste nothing, and let
            every ingredient speak. From our wood-fired grill to our dessert atelier, every detail
            exists to make your evening unforgettable.
          </p>

          <div style={{ display: 'grid', gap: 18, marginTop: 34 }}>
            {VALUES.map((v) => (
              <div key={v.title} className="about-value about-reveal">
                <span className="value-icon">{v.icon}</span>
                <div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--cream)' }}>{v.title}</h3>
                  <p style={{ fontSize: '.92rem', color: 'var(--text-muted)' }}>{v.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-stats about-reveal">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <span>
                  <span className="stat-value" data-count={s.value}>
                    0
                  </span>
                  <span className="stat-suffix">{s.suffix}</span>
                </span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
