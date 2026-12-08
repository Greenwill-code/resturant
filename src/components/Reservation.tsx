import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle2, CalendarCheck } from 'lucide-react';

const INFO = [
  { icon: <MapPin size={18} />, label: 'Address', lines: ['12 Ember Lane, Bandra West', 'Mumbai 400050, India'] },
  { icon: <Phone size={18} />, label: 'Phone', lines: ['+91 98200 44556'] },
  { icon: <Mail size={18} />, label: 'Email', lines: ['reservations@sableandsmoke.in'] },
  { icon: <Clock size={18} />, label: 'Opening Hours', lines: ['Tue – Sun · 12:00 – 15:30', 'Tue – Sun · 18:30 – 23:00'] },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

const EMPTY: FormState = { name: '', email: '', phone: '', date: '', time: '', guests: '2', requests: '' };

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '14px 16px',
  background: 'rgba(255,255,255,.05)',
  border: '1px solid rgba(212,162,78,.22)',
  borderRadius: 12,
  color: 'var(--cream)',
  fontSize: '.95rem',
  outline: 'none',
  transition: 'border-color .3s ease, box-shadow .3s ease',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '.72rem',
  fontWeight: 600,
  letterSpacing: '.18em',
  textTransform: 'uppercase',
  color: 'var(--gold)',
  marginBottom: 8,
};

export default function Reservation() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number';
    if (!form.date) next.date = 'Choose a date';
    if (!form.time) next.time = 'Choose a time';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const errStyle = { borderColor: '#e26d5a' };

  return (
    <section id="contact" className="section reservation grain">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 60px' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>Reservations</p>
          <h2 className="section-title" style={{ marginTop: 18 }}>
            Let's Make Your Dining <em>Special</em>
          </h2>
          <p className="section-lede" style={{ marginInline: 'auto' }}>
            Evenings at Sable &amp; Smoke are intimate and tables are limited. Reserve yours and
            our team will take care of the rest.
          </p>
        </div>

        <div className="res-grid">
          <div className="res-info">
            {INFO.map((item) => (
              <div key={item.label} className="info-card">
                <span className="info-icon">{item.icon}</span>
                <div>
                  <h3>{item.label}</h3>
                  {item.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            ))}
            <div
              className="map-embed"
              style={{
                marginTop: 8,
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid var(--line)',
                filter: 'grayscale(.6) contrast(1.05) brightness(.85)',
                minHeight: 220,
              }}
            >
              <iframe
                title="Sable & Smoke location map"
                src="https://maps.google.com/maps?q=Bandra%20West%2C%20Mumbai&z=14&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="res-form-wrap">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="success-card"
                >
                  <CheckCircle2 size={56} color="var(--gold)" />
                  <h3>Reservation Received</h3>
                  <p>
                    Thank you, {form.name.split(' ')[0]}. Your table for {form.guests} on{' '}
                    {form.date} at {form.time} is requested. We'll confirm by email shortly.
                  </p>
                  <p style={{ fontSize: '.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    This is a demonstration form — no real booking has been made.
                  </p>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(EMPTY);
                    }}
                  >
                    Make Another Reservation
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="res-form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="form-row">
                    <div>
                      <label htmlFor="res-name" style={labelStyle}>Name</label>
                      <input id="res-name" style={{ ...inputStyle, ...(errors.name ? errStyle : {}) }} value={form.name} onChange={set('name')} placeholder="Your full name" />
                      {errors.name && <p className="field-error">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="res-email" style={labelStyle}>Email</label>
                      <input id="res-email" type="email" style={{ ...inputStyle, ...(errors.email ? errStyle : {}) }} value={form.email} onChange={set('email')} placeholder="you@example.com" />
                      {errors.email && <p className="field-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="form-row form-row--3">
                    <div>
                      <label htmlFor="res-phone" style={labelStyle}>Phone</label>
                      <input id="res-phone" type="tel" style={{ ...inputStyle, ...(errors.phone ? errStyle : {}) }} value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
                      {errors.phone && <p className="field-error">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="res-date" style={labelStyle}>Date</label>
                      <input id="res-date" type="date" style={{ ...inputStyle, ...(errors.date ? errStyle : {}) }} value={form.date} onChange={set('date')} min="2026-12-08" />
                      {errors.date && <p className="field-error">{errors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="res-time" style={labelStyle}>Time</label>
                      <input id="res-time" type="time" style={{ ...inputStyle, ...(errors.time ? errStyle : {}) }} value={form.time} onChange={set('time')} />
                      {errors.time && <p className="field-error">{errors.time}</p>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div>
                      <label htmlFor="res-guests" style={labelStyle}>Number of Guests</label>
                      <select id="res-guests" style={{ ...inputStyle, appearance: 'none' }} value={form.guests} onChange={set('guests')}>
                        {['1', '2', '3', '4', '5', '6', '7', '8+'].map((g) => (
                          <option key={g} value={g} style={{ background: 'var(--charcoal-2)' }}>
                            {g} {g === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="res-requests" style={labelStyle}>Special Requests</label>
                    <textarea id="res-requests" rows={4} style={{ ...inputStyle, resize: 'vertical' }} value={form.requests} onChange={set('requests')} placeholder="Anniversary, allergies, seating preference..." />
                  </div>

                  <motion.button
                    type="submit"
                    className="btn btn-gold"
                    style={{ width: '100%', marginTop: 10 }}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CalendarCheck size={17} /> Reserve Your Table
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
