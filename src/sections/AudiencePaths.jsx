import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Mic, Building2, Briefcase, Rocket, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { AUDIENCES } from '../data/content';

const ICONS = {
  mic: Mic,
  building: Building2,
  briefcase: Briefcase,
  rocket: Rocket,
};

export default function AudiencePaths() {
  const [active, setActive] = useState(0);
  const current = AUDIENCES[active];
  const Icon = ICONS[current.icon] || Mic;

  return (
    <section id="about" style={{ padding: '100px 0 96px', background: '#FBF9F5', borderTop: '1px solid #E7E3DA', borderBottom: '1px solid #E7E3DA' }}>
      <div className="container-shell">
        <div className="aud-head" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 32, alignItems: 'end', marginBottom: 52 }}>
          <Reveal>
            <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>One community, many starting points</span>
            <h2 className="display-section" style={{ color: '#182219', maxWidth: 700 }}>
              Built for everyone<br />who's <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>starting something.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-large" style={{ maxWidth: 520, justifySelf: 'end' }}>
              Whether you're a student finding your voice, a college building opportunity, a brand looking for real reach, or a founder with an idea — there's a door here for you.
            </p>
          </Reveal>
        </div>

        <div className="aud-layout">
          {/* Selector */}
          <Reveal className="aud-selector" delay={0.05}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {AUDIENCES.map((a, i) => {
                const ItemIcon = ICONS[a.icon] || Mic;
                const isActive = i === active;
                return (
                  <button
                    key={a.id}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    aria-label={`Show ${a.eyebrow}`}
                    className="aud-tab"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '20px 20px',
                      borderRadius: 18,
                      border: isActive ? '1.5px solid #182219' : '1.5px solid #DDDAD1',
                      background: isActive ? '#182219' : '#FFFFFF',
                      color: isActive ? '#F7F4EE' : '#182219',
                      textAlign: 'left',
                      transition: 'all 0.25s ease',
                      cursor: 'pointer',
                      width: '100%',
                    }}
                  >
                    <span style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      background: isActive ? a.color : '#F3F1EA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.25s ease',
                    }}>
                      <ItemIcon size={22} color="#182219" />
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: 15, fontWeight: 700, lineHeight: 1.25, marginBottom: 3 }}>
                        {a.eyebrow.replace('For ', '')}
                      </span>
                      <span style={{ display: 'block', fontSize: 12, color: isActive ? '#C9D2C5' : '#6A756A', lineHeight: 1.4 }}>
                        {a.id === 'students' ? 'Speak, learn, grow' :
                         a.id === 'colleges' ? 'Partner & empower' :
                         a.id === 'companies' ? 'Reach & collaborate' :
                         'Build & connect'}
                      </span>
                    </span>
                    <ArrowUpRight size={18} style={{ marginLeft: 'auto', flexShrink: 0, opacity: isActive ? 1 : 0.35 }} />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal className="aud-panel-wrap" delay={0.1}>
            <div style={{ position: 'relative', minHeight: 440 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="aud-panel"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DDDAD1',
                    borderRadius: 28,
                    padding: '40px 36px',
                    minHeight: 440,
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Accent blob */}
                  <div aria-hidden="true" style={{
                    position: 'absolute', top: -60, right: -60, width: 220, height: 220,
                    borderRadius: '50%', background: current.color, opacity: 0.35, filter: 'blur(10px)',
                  }} />

                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 10,
                        padding: '10px 16px', background: '#F7F4EE', border: '1px solid #E6E2D9',
                        borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em',
                        textTransform: 'uppercase', color: '#3D4A40',
                      }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: current.color, border: '1px solid rgba(0,0,0,0.05)' }} />
                        {current.eyebrow}
                      </span>
                      <div style={{
                        width: 56, height: 56, borderRadius: 18, background: current.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={26} color="#182219" />
                      </div>
                    </div>

                    <h3 className="display-card" style={{ color: '#182219', marginBottom: 18, whiteSpace: 'pre-line', maxWidth: 520, fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1.05 }}>
                      {current.title}
                    </h3>
                    <p style={{ fontSize: 17, lineHeight: 1.8, color: '#4A5850', maxWidth: 560, marginBottom: 28 }}>
                      {current.description}
                    </p>

                    <div className="aud-perks" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px 20px', marginBottom: 32 }}>
                      {current.perks.map((perk) => (
                        <div key={perk} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                          <CheckCircle2 size={18} color="#6A8F52" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span style={{ fontSize: 14, color: '#3D4A40', lineHeight: 1.6, fontWeight: 500 }}>{perk}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                      <a
                        href={current.href}
                        target={current.href.startsWith('http') ? '_blank' : undefined}
                        rel={current.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="btn-primary"
                        style={{ background: '#182219' }}
                      >
                        {current.cta}
                        <ArrowUpRight size={18} />
                      </a>
                      <span style={{ fontSize: 13, color: '#6A756A' }}>
                        {current.id === 'students' ? 'Free to join. No gatekeeping.' :
                         current.id === 'colleges' ? 'Built for every discipline.' :
                         current.id === 'companies' ? 'Pan-India. Multi-disciplinary.' :
                         'For builders, dreamers & doers.'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .aud-layout {
          display: grid;
          grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
          gap: 28px;
          align-items: stretch;
        }
        @media (max-width: 1100px) {
          .aud-layout {
            grid-template-columns: 1fr;
          }
          .aud-selector > div {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
        }
        @media (max-width: 700px) {
          .aud-head { grid-template-columns: 1fr !important; gap: 18px !important; }
          .aud-selector > div {
            grid-template-columns: 1fr !important;
          }
          .aud-panel { padding: 28px 22px !important; min-height: auto !important; }
          .aud-panel .display-card { white-space: normal !important; }
        }
        @media (max-width: 540px) {
          .aud-perks {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
