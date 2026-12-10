import { ArrowUpRight, Calendar, Trophy, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPETITIONS } from '../data/content';

export default function Competitions() {
  const featured = COMPETITIONS.find((c) => c.featured);
  const others = COMPETITIONS.filter((c) => !c.featured);

  return (
    <section id="competitions" style={{ padding: '100px 0', background: '#182219', color: '#F7F4EE', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: -100, right: -60, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(201,240,106,0.22) 0%, rgba(201,240,106,0.0) 70%)' }} />
        <div style={{ position: 'absolute', bottom: -80, left: '10%', width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, rgba(255,122,92,0.12) 0%, rgba(255,122,92,0.0) 70%)' }} />
      </div>

      <div className="container-shell" style={{ position: 'relative', zIndex: 1 }}>
        <div className="comp-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32, marginBottom: 48, flexWrap: 'wrap' }}>
          <Reveal>
            <span className="section-label section-label-light" style={{ marginBottom: 18, display: 'inline-flex' }}>Live right now</span>
            <h2 className="display-section" style={{ color: '#F7F4EE', maxWidth: 760 }}>
              Don't just watch.
              <br />
              <span className="serif" style={{ fontStyle: 'italic', color: '#C9F06A' }}>Jump in.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: '#C5CEC2', maxWidth: 420, marginBottom: 8 }}>
              Real competitions. Real stakes. Real opportunities to build something that matters — and get noticed for it.
            </p>
          </Reveal>
        </div>

        <div className="comp-grid">
          {/* Featured */}
          <Reveal className="comp-featured" delay={0.05}>
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="comp-featured-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                minHeight: 420,
                background: 'linear-gradient(180deg, #243328 0%, #1E2B21 100%)',
                border: '1px solid #3A4A3D',
                borderRadius: 28,
                padding: '32px 32px 28px',
                textDecoration: 'none',
                color: 'inherit',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              <div aria-hidden="true" style={{ position: 'absolute', top: -40, right: -20, width: 260, height: 260, borderRadius: '50%', background: featured.tagColor, opacity: 0.12, filter: 'blur(10px)' }} />
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 28, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'rgba(201,240,106,0.12)', border: '1px solid rgba(201,240,106,0.28)', color: '#C9F06A', borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      <Sparkles size={14} />
                      {featured.tag}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: 'rgba(255,255,255,0.06)', color: '#DCE5D8', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7DD87A', boxShadow: '0 0 0 4px rgba(125,216,122,0.12)' }} />
                      {featured.deadline}
                    </span>
                  </div>
                  <span style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(247,244,238,0.08)', border: '1px solid rgba(247,244,238,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F7F4EE' }}>
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#AAB7A6', marginBottom: 14 }}>Flagship challenge</p>
                <h3 className="serif" style={{ fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1.06, letterSpacing: '-0.02em', color: '#F7F4EE', marginBottom: 18, maxWidth: 620, fontWeight: 400 }}>
                  {featured.title}
                </h3>
                <p style={{ fontSize: 16, lineHeight: 1.85, color: '#C5CEC2', maxWidth: 620, marginBottom: 28 }}>
                  {featured.description}
                </p>

                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
                    <div>
                      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#93A090', marginBottom: 6 }}>Prize pool</p>
                      <p style={{ fontSize: 18, fontWeight: 700, color: '#F7F4EE', margin: 0 }}>{featured.prize}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#93A090', marginBottom: 6 }}>Bonus</p>
                      <p style={{ fontSize: 16, fontWeight: 600, color: '#D8E2D5', margin: 0 }}>{featured.extra}</p>
                    </div>
                  </div>
                  <span className="btn-primary btn-primary-volt" style={{ pointerEvents: 'none' }}>
                    Register on Unstop <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>

          {/* Other competitions */}
          <div className="comp-others">
            {others.map((c, i) => (
              <Reveal key={c.title} delay={0.08 + i * 0.06}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comp-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '24px 24px 22px',
                    background: '#1E2A20',
                    border: '1px solid #344238',
                    borderRadius: 22,
                    textDecoration: 'none',
                    color: 'inherit',
                    minHeight: 100,
                    height: '100%',
                    transition: 'transform 0.25s ease, border-color 0.25s ease, background 0.25s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', padding: '7px 12px',
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: c.tagColor, borderRadius: 999, fontSize: 11, fontWeight: 700,
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                    }}>
                      {c.tag}
                    </span>
                    <ArrowUpRight size={18} color="#AAB7A6" style={{ flexShrink: 0, marginTop: 4 }} />
                  </div>
                  <h3 style={{ fontSize: 20, lineHeight: 1.35, fontWeight: 700, color: '#F2F0E9', marginBottom: 10, letterSpacing: '-0.01em' }}>
                    {c.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: '#B5C0B2', marginBottom: 18, flex: 1 }}>
                    {c.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 'auto' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#DCE5D8' }}>{c.prize}</span>
                    <span style={{ fontSize: 12, color: '#93A090' }}>{c.deadline}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .comp-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 20px;
          align-items: stretch;
        }
        .comp-others {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        .comp-featured-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.25);
        }
        .comp-card:hover {
          transform: translateY(-3px);
          border-color: #5A6E5E !important;
          background: #232F25 !important;
        }
        @media (max-width: 1100px) {
          .comp-grid { grid-template-columns: 1fr; }
          .comp-others { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 700px) {
          .comp-others { grid-template-columns: 1fr; }
          .comp-featured-card { padding: 26px 22px !important; min-height: auto !important; }
        }
      `}</style>
    </section>
  );
}
