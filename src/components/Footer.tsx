import { useState } from 'react';
import { Instagram, Facebook, Youtube, Send, Check } from 'lucide-react';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: "Chef's Special", href: '#special' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-logo">
            Sable <span>&amp;</span> Smoke
          </p>
          <p className="footer-desc">
            A candlelit celebration of fire, smoke and seasonal produce in the heart of Mumbai.
            Every plate, a quiet masterpiece.
          </p>
          <div className="social-row">
            {[
              { icon: <Instagram size={18} />, label: 'Instagram', href: 'https://instagram.com' },
              { icon: <Facebook size={18} />, label: 'Facebook', href: 'https://facebook.com' },
              { icon: <Youtube size={18} />, label: 'YouTube', href: 'https://youtube.com' },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="social-btn">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-heading">Explore</h3>
          <ul className="footer-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Visit Us</h3>
          <ul className="footer-contact">
            <li>12 Ember Lane, Bandra West</li>
            <li>Mumbai 400050, India</li>
            <li>
              <a href="tel:+919820044556">+91 98200 44556</a>
            </li>
            <li>
              <a href="mailto:reservations@sableandsmoke.in">reservations@sableandsmoke.in</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Hours &amp; Newsletter</h3>
          <ul className="footer-contact">
            <li>Tue – Sun · 12:00 – 15:30</li>
            <li>Tue – Sun · 18:30 – 23:00</li>
            <li style={{ marginTop: 10, color: 'var(--text-muted)' }}>Closed Mondays</li>
          </ul>
          <form className="newsletter" onSubmit={subscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email for newsletter"
              required
            />
            <button type="submit" aria-label="Subscribe">
              {subscribed ? <Check size={17} /> : <Send size={17} />}
            </button>
          </form>
          {subscribed && <p className="newsletter-ok">Welcome to the table — you're subscribed.</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
          <p>© 2026 Sable &amp; Smoke. All rights reserved.</p>
          <p style={{ opacity: 0.6 }}>Crafted with fire &amp; patience.</p>
        </div>
      </div>
    </footer>
  );
}
