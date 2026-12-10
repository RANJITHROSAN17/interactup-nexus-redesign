import { ArrowUpRight, MapPin, ClipboardCheck, Users, Building2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { publicImage } from '../utils/assets';

const CITIES = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'];

const POINTS = [
  {
    icon: Users,
    title: 'Vetted, multidisciplinary cohorts',
    text: 'Student leaders across Engineering, Medical, Law, Management, Commerce & Arts — trained and ready to execute.',
  },
  {
    icon: ClipboardCheck,
    title: 'Structured, on-ground execution',
    text: 'Mystery audits, stock audits, market research, and field assignments with real reporting and quality checks.',
  },
  {
    icon: Building2,
    title: 'Built for brands & campuses',
    text: 'Companies get pan-India reach. Colleges get live projects brought directly to campus for measurable student impact.',
  },
];

export default function LiveProjects() {
  return (
    <section id="live-projects" style={{ padding: '100px 0', background: '#FBF9F5' }}>
      <div className="container-shell">
        <div className="lp-grid">
          {/* Visual side */}
          <Reveal className="lp-visual">
            <div style={{ position: 'relative', height: '100%', minHeight: 520 }}>
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden',
                background: '#DAD6CD',
              }}>
                <img
                  src={publicImage('gallery-meetup.png')}
                  alt="InteractUp community meetup and professional networking"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.68) contrast(1.02) brightness(0.96)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(24,34,25,0.62) 0%, rgba(24,34,25,0.05) 50%)' }} />
              </div>

              {/* Overlay card */}
              <div style={{
                position: 'absolute', left: 24, bottom: 24, right: 24,
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap',
              }}>
                <div style={{ color: '#F7F4EE', maxWidth: 340 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#D7E6C8', marginBottom: 8 }}>Pan-India execution</p>
                  <p className="serif" style={{ fontSize: 30, lineHeight: 1.15, margin: 0 }}>Real work. Real cities. Real impact.</p>
                </div>
              </div>

              {/* Floating tag */}
              <div style={{
                position: 'absolute', top: 24, left: 24,
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '10px 16px', background: 'rgba(247,244,238,0.94)',
                backdropFilter: 'blur(8px)', borderRadius: 999, border: '1px solid rgba(255,255,255,0.5)',
                boxShadow: '0 8px 20px rgba(24,34,25,0.1)',
              }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#7CB85A', boxShadow: '0 0 0 4px rgba(124,184,90,0.15)' }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#182219' }}>Live across 45+ cities</span>
              </div>
            </div>
          </Reveal>

          {/* Content side */}
          <Reveal className="lp-content" delay={0.1}>
            <div style={{ padding: '10px 0' }}>
              <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>Beyond textbooks</span>
              <h2 className="display-section" style={{ color: '#182219', marginBottom: 22, maxWidth: 620 }}>
                Hands-on work that
                <br />
                <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>actually counts.</span>
              </h2>
              <p className="body-large" style={{ maxWidth: 560, marginBottom: 30 }}>
                InteractUp's vetted pan-India cohorts execute structured on-ground assignments — from mystery audits and market research to campus drives and corporate collaborations.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginBottom: 32 }}>
                {POINTS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <div style={{
                        width: 46, height: 46, borderRadius: 14, background: '#EEF5D6',
                        border: '1px solid #DCE8BE', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', flexShrink: 0, color: '#4F6A2F',
                      }}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p style={{ fontSize: 16, fontWeight: 700, color: '#182219', marginBottom: 5 }}>{p.title}</p>
                        <p style={{ fontSize: 14, lineHeight: 1.75, color: '#5E6A60', margin: 0 }}>{p.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginBottom: 32 }}>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6A756A', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={14} /> Where we operate
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {CITIES.map((city) => (
                    <span key={city} style={{
                      padding: '9px 14px', background: '#FFFFFF', border: '1px solid #DDDAD1',
                      borderRadius: 999, fontSize: 13, fontWeight: 500, color: '#3D4A40',
                    }}>
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <a href="#partners" onClick={(e) => { e.preventDefault(); const el = document.querySelector('#partners'); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' }); }} className="btn-primary">
                  Collaborate with us <ArrowUpRight size={18} />
                </a>
                <a href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Join as a student
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .lp-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 48px;
          align-items: center;
        }
        @media (max-width: 1000px) {
          .lp-grid { grid-template-columns: 1fr; gap: 28px; }
          .lp-visual > div { min-height: 420px !important; position: relative !important; }
          .lp-visual > div > div:first-child { position: relative !important; height: 420px !important; }
        }
        @media (max-width: 600px) {
          .lp-visual > div > div:first-child { height: 340px !important; }
        }
      `}</style>
    </section>
  );
}
