import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Mic, Drama, Brain, Briefcase, Linkedin, Map, Lightbulb,
  Rocket, Heart, Sparkles, Globe, Plane, ArrowRight
} from 'lucide-react';
import Reveal from '../components/Reveal';
import { INITIATIVES, INITIATIVE_FILTERS } from '../data/content';

const ICONS = {
  users: Users,
  mic: Mic,
  drama: Drama,
  brain: Brain,
  briefcase: Briefcase,
  linkedin: Linkedin,
  map: Map,
  lightbulb: Lightbulb,
  rocket: Rocket,
  heart: Heart,
  spark: Sparkles,
  globe: Globe,
  plane: Plane,
};

const CATEGORY_COLORS = {
  'Soft Skills & Stage': { bg: '#EEF5D6', fg: '#4F6A2F', dot: '#9FC44A' },
  'Hard Skills & Careers': { bg: '#E8F1F6', fg: '#3F6275', dot: '#7FB3CC' },
  'Execution & Startups': { bg: '#FBEAE4', fg: '#8A4A3A', dot: '#F09A84' },
  'Wellness & Global': { bg: '#F5EDD8', fg: '#7A6530', dot: '#E0C06A' },
};

export default function Initiatives() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? INITIATIVES : INITIATIVES.filter((i) => i.category === filter);

  return (
    <section id="initiatives" style={{ padding: '100px 0', background: '#F7F4EE' }}>
      <div className="container-shell">
        <div className="init-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 28, marginBottom: 32, flexWrap: 'wrap' }}>
          <Reveal>
            <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>13+ ways to grow</span>
            <h2 className="display-section" style={{ color: '#182219', maxWidth: 720 }}>
              Everything under
              <br />
              <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>one roof.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-large" style={{ maxWidth: 440, marginBottom: 6 }}>
              From conquering stage fear to launching a startup — every initiative is built to turn potential into momentum.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="init-filters" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
            {INITIATIVE_FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  style={{
                    padding: '12px 18px',
                    borderRadius: 999,
                    border: active ? '1.5px solid #182219' : '1.5px solid #D8D5CC',
                    background: active ? '#182219' : '#FFFFFF',
                    color: active ? '#F7F4EE' : '#4A5850',
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.22s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {f}
                  {f === 'All' && <span style={{ marginLeft: 8, opacity: 0.7, fontSize: 12 }}>13</span>}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="init-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 18 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const Icon = ICONS[item.icon] || Sparkles;
              const colors = CATEGORY_COLORS[item.category] || CATEGORY_COLORS['Soft Skills & Stage'];
              return (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="init-card"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DDDAD1',
                    borderRadius: 24,
                    padding: '26px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: 220,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 22 }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: colors.bg, color: colors.fg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={22} />
                    </div>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                      textTransform: 'uppercase', color: '#6A756A',
                      padding: '6px 0',
                      textAlign: 'right',
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
                      {item.category}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 700, color: '#182219', marginBottom: 10, letterSpacing: '-0.01em' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: '#5E6A60', margin: 0, marginTop: 'auto' }}>
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <div className="init-bottom" style={{
            marginTop: 28,
            padding: '20px 24px',
            background: '#EEF5D6',
            border: '1px solid #DCE8BE',
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: '#C9F06A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Sparkles size={20} color="#182219" />
              </div>
              <div>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#182219', marginBottom: 3 }}>Most initiatives are 100% free.</p>
                <p style={{ fontSize: 14, color: '#55644F', margin: 0, lineHeight: 1.6 }}>No gatekeeping. No hidden fees. Just show up and start.</p>
              </div>
            </div>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: '#182219', padding: '10px 0' }}
            >
              Find your circle <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>

      <style>{`
        .init-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .init-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 34px rgba(24, 34, 25, 0.07);
          border-color: #C9CEC2 !important;
        }
        @media (max-width: 1200px) {
          .init-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 860px) {
          .init-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 560px) {
          .init-grid { grid-template-columns: 1fr !important; }
          .init-filters { flex-wrap: nowrap !important; overflow-x: auto; padding-bottom: 6px; -webkit-overflow-scrolling: touch; }
          .init-filters button { flex-shrink: 0; }
        }
      `}</style>
    </section>
  );
}
