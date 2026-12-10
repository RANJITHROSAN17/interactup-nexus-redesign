import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import { STATS } from '../data/content';

export default function Impact() {
  return (
    <section id="impact" style={{ padding: '100px 0', background: '#F0EBE1', position: 'relative', overflow: 'hidden' }}>
      {/* decorative */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', pointerEvents: 'none' }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.35 }}>
          <defs>
            <pattern id="impactDots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="#B9C4B2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#impactDots)" />
        </svg>
      </div>

      <div className="container-shell" style={{ position: 'relative', zIndex: 1 }}>
        <div className="impact-top" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 0.9fr)', gap: 48, alignItems: 'end', marginBottom: 56 }}>
          <Reveal>
            <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>The impact so far</span>
            <h2 className="display-section" style={{ color: '#182219', maxWidth: 760 }}>
              Not just a community.
              <br />
              <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>A launchpad.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-large" style={{ maxWidth: 520 }}>
              InteractUp is a registered national-level NGO building a generation of confident speakers, leaders, and builders — through real opportunities, not just motivation.
            </p>
            <a
              href="https://www.linkedin.com/company/interactup/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 20, fontSize: 15, fontWeight: 700, color: '#182219', borderBottom: '1.5px solid #C9F06A', paddingBottom: 4 }}
            >
              See our journey on LinkedIn <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>

        <div className="impact-grid">
          <Reveal className="impact-stats" delay={0.05}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 18,
            }}>
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: '#FBF9F5',
                    border: '1px solid #DDDAD1',
                    borderRadius: 24,
                    padding: '30px 28px',
                    minHeight: 170,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <p className="serif" style={{ fontSize: 'clamp(42px, 5vw, 68px)', lineHeight: 0.95, color: '#182219', marginBottom: 16, letterSpacing: '-0.03em' }}>
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </p>
                  <div>
                    <p style={{ fontSize: 16, fontWeight: 700, color: '#182219', marginBottom: 4 }}>{stat.label}</p>
                    <p style={{ fontSize: 13, color: '#6A756A', margin: 0 }}>{stat.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="impact-story" delay={0.12}>
            <div style={{
              background: '#182219',
              color: '#F7F4EE',
              borderRadius: 28,
              padding: '36px 32px',
              height: '100%',
              minHeight: 360,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div aria-hidden="true" style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(201,240,106,0.18)', filter: 'blur(5px)' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C9F06A', marginBottom: 24 }}>What we believe</p>
                <p className="serif" style={{ fontSize: 'clamp(30px, 3.5vw, 46px)', lineHeight: 1.2, color: '#F7F4EE', marginBottom: 24, letterSpacing: '-0.02em' }}>
                  "You don't have to be great to start, but you have to start to be great."
                </p>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: '#C5CEC2', maxWidth: 440 }}>
                  That's the whole point. InteractUp gives students, professionals, and builders a place to show up before they feel ready — and grow faster because of it.
                </p>
              </div>

              <div style={{ position: 'relative', zIndex: 1, marginTop: 36, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {['Students', 'Colleges', 'Companies', 'Communities'].map((tag) => (
                  <span key={tag} style={{
                    padding: '10px 16px',
                    borderRadius: 999,
                    border: '1px solid rgba(247,244,238,0.18)',
                    color: '#DCE5D8',
                    fontSize: 13,
                    fontWeight: 500,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Proof strip */}
        <Reveal delay={0.1}>
          <div className="impact-proof" style={{
            marginTop: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 18,
          }}>
            {[
              { k: 'Live Projects', v: 'Field audits, research & campus drives across Indian cities' },
              { k: 'Internships', v: 'Curated pathways & freelancing opportunities for members' },
              { k: 'Global Meets', v: 'Monthly international youth conferences & cross-border exchanges' },
              { k: 'Startup Lab', v: 'Pitching arenas, funding expos & a real idea-testing ground' },
            ].map((item) => (
              <div key={item.k} style={{ padding: '22px 0', borderTop: '1px solid #C9CFC2' }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#182219', marginBottom: 8 }}>{item.k}</p>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: '#5E6A60', margin: 0 }}>{item.v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <style>{`
        .impact-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
          gap: 20px;
          align-items: stretch;
        }
        @media (max-width: 1100px) {
          .impact-top { grid-template-columns: 1fr !important; gap: 20px !important; }
          .impact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .impact-stats > div { grid-template-columns: 1fr !important; }
          .impact-proof { grid-template-columns: 1fr !important; gap: 0 !important; }
        }
        @media (max-width: 900px) and (min-width: 641px) {
          .impact-proof { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
      `}</style>
    </section>
  );
}
