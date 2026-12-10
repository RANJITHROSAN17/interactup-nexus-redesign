import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { GALLERY } from '../data/content';

const FILTERS = ['All', 'Leader Talks', 'Debates & Battles', 'Workshops & Meetups'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? GALLERY : GALLERY.filter((g) => g.label === filter);

  return (
    <section id="stories" style={{ padding: '100px 0', background: '#F0EBE1', overflow: 'hidden' }}>
      <div className="container-shell">
        <div className="gallery-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 28, marginBottom: 28, flexWrap: 'wrap' }}>
          <Reveal>
            <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>The community in action</span>
            <h2 className="display-section" style={{ color: '#182219', maxWidth: 700 }}>
              Real moments.
              <br />
              <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>Real growth.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-large" style={{ maxWidth: 420, marginBottom: 6 }}>
              From leader talks and debate battles to workshops and city meetups — this is what showing up looks like.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  style={{
                    padding: '11px 18px',
                    borderRadius: 999,
                    border: active ? '1.5px solid #182219' : '1.5px solid #CDCAC0',
                    background: active ? '#182219' : 'transparent',
                    color: active ? '#F7F4EE' : '#4A5850',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 18 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.article
                key={item.src}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="gallery-card"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #DDDAD1',
                  borderRadius: 24,
                  overflow: 'hidden',
                  gridRow: idx === 0 && filter === 'All' ? 'span 1' : 'span 1',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: idx === 0 && filter === 'All' ? '4 / 4.2' : '4 / 3.6', overflow: 'hidden', background: '#DAD6CD' }}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'saturate(0.72) contrast(1.02)', transition: 'transform 0.5s ease' }}
                    className="gallery-img"
                  />
                  <div style={{ position: 'absolute', top: 16, left: 16 }}>
                    <span style={{
                      display: 'inline-flex', padding: '8px 12px',
                      background: 'rgba(247,244,238,0.94)', backdropFilter: 'blur(6px)',
                      borderRadius: 999, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.05em', textTransform: 'uppercase', color: '#3D4A40',
                      border: '1px solid rgba(255,255,255,0.5)',
                    }}>
                      {item.label}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '18px 20px 20px' }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: '#182219', lineHeight: 1.35, margin: 0 }}>{item.title}</h3>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="gallery-quote" style={{
            marginTop: 28,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) auto',
            gap: 24,
            alignItems: 'end',
            padding: '28px 0 0',
            borderTop: '1px solid #CDCAC0',
          }}>
            <div>
              <p className="serif" style={{ fontSize: 'clamp(24px, 3vw, 36px)', lineHeight: 1.3, color: '#182219', maxWidth: 860, marginBottom: 10 }}>
                "Built by students. Backed by community. Open to anyone brave enough to start."
              </p>
              <p style={{ fontSize: 14, color: '#6A756A', margin: 0 }}>The InteractUp spirit</p>
            </div>
            <a
              href="https://www.linkedin.com/company/interactup/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ alignSelf: 'center' }}
            >
              Follow the journey <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>

      <style>{`
        .gallery-card:hover .gallery-img {
          transform: scale(1.03);
        }
        .gallery-card {
          transition: box-shadow 0.25s ease, transform 0.25s ease;
        }
        .gallery-card:hover {
          box-shadow: 0 14px 34px rgba(24, 34, 25, 0.08);
          transform: translateY(-3px);
        }
        @media (max-width: 1000px) {
          .gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 600px) {
          .gallery-grid { grid-template-columns: 1fr !important; }
          .gallery-quote { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
