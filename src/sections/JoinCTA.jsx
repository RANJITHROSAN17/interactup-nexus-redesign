import { ArrowUpRight, MessageCircle, Linkedin } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function JoinCTA() {
  return (
    <section id="join" style={{ padding: '100px 0 110px', background: '#182219', color: '#F7F4EE', position: 'relative', overflow: 'hidden' }}>
      {/* Decor */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle at 40% 40%, rgba(201,240,106,0.20) 0%, rgba(201,240,106,0.0) 70%)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '5%', width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle at 60% 60%, rgba(169,212,232,0.12) 0%, rgba(169,212,232,0.0) 72%)' }} />
        {/* big wordmark in background */}
        <div style={{
          position: 'absolute', bottom: -30, left: -10, right: -10,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: 'clamp(80px, 16vw, 260px)', lineHeight: 0.85,
          letterSpacing: '-0.04em', color: 'rgba(247,244,238,0.035)',
          whiteSpace: 'nowrap', userSelect: 'none',
        }}>
          INTERACTUP
        </div>
      </div>

      <div className="container-shell" style={{ position: 'relative', zIndex: 1 }}>
        <div className="join-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)', gap: 40, alignItems: 'end' }}>
          <Reveal>
            <div>
              <span className="section-label section-label-light" style={{ marginBottom: 22, display: 'inline-flex' }}>Ready when you are</span>
              <h2 className="display-section" style={{ color: '#F7F4EE', marginBottom: 24, maxWidth: 820 }}>
                Your first step doesn't have to be big.
                <br />
                <span className="serif" style={{ fontStyle: 'italic', color: '#C9F06A' }}>It just has to be yours.</span>
              </h2>
              <p style={{ fontSize: 19, lineHeight: 1.8, color: '#C5CEC2', maxWidth: 620, marginBottom: 34 }}>
                Join 6,000+ students, professionals, and builders who decided to start — and found a community that made it easier.
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-primary-volt"
                >
                  <MessageCircle size={18} />
                  Join the WhatsApp community
                </a>
                <a
                  href="https://www.linkedin.com/company/interactup/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline btn-outline-light"
                >
                  <Linkedin size={18} />
                  Follow on LinkedIn
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div style={{ justifySelf: 'end', width: '100%', maxWidth: 440 }}>
              <div style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 24,
                padding: '28px 28px',
                backdropFilter: 'blur(4px)',
              }}>
                <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#AAB7A6', marginBottom: 18 }}>What you'll find inside</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    'A supportive, no-ego community',
                    'Free speaking & debate sessions',
                    'Real projects, internships & opportunities',
                    'People from every stream, every city',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, color: '#E2E8DF', lineHeight: 1.6 }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#C9F06A', flexShrink: 0, marginTop: 8 }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <p style={{ fontSize: 14, color: '#AAB7A6', margin: 0, lineHeight: 1.7 }}>
                    <span style={{ color: '#F7F4EE', fontWeight: 600 }}>100% free.</span> No gatekeeping. Just show up.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .join-grid { grid-template-columns: 1fr !important; }
          .join-grid > div:last-child { justify-self: start !important; max-width: 100% !important; }
        }
      `}</style>
    </section>
  );
}
