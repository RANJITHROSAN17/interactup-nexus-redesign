import { ArrowUpRight, Trophy, FlaskConical, Target, BadgeCheck, Globe2, Compass, Building2, Handshake } from 'lucide-react';
import Reveal from '../components/Reveal';
import { PARTNER_BENEFITS } from '../data/content';

const ICONS = {
  trophy: Trophy,
  flask: FlaskConical,
  target: Target,
  badge: BadgeCheck,
  globe: Globe2,
  compass: Compass,
};

export default function CollegePartners() {
  return (
    <section id="partners" style={{ padding: '100px 0', background: '#F7F4EE' }}>
      <div className="container-shell">
        <div className="partner-top" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)', gap: 48, alignItems: 'start', marginBottom: 28 }}>
          <Reveal>
            <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>For colleges & institutions</span>
            <h2 className="display-section" style={{ color: '#182219', marginBottom: 22, maxWidth: 620 }}>
              Bring the movement
              <br />
              <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>to your campus.</span>
            </h2>
            <p className="body-large" style={{ maxWidth: 480, marginBottom: 28 }}>
              Launch an official InteractUp chapter and give your students verified opportunities — from competitions and live projects to internships and international delegations.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 28 }}>
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Open a college chapter <ArrowUpRight size={18} />
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 0 0', borderTop: '1px solid #DDDAD1' }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: '#EEF5D6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Building2 size={22} color="#4F6A2F" />
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#5E6A60', margin: 0 }}>
                <span style={{ fontWeight: 700, color: '#182219' }}>Built for every discipline.</span> Engineering, Medical, Law, Management, Commerce, Arts & Sciences.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="partner-benefits" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 16,
            }}>
              {PARTNER_BENEFITS.map((b) => {
                const Icon = ICONS[b.icon] || Trophy;
                return (
                  <div key={b.title} style={{
                    background: '#FFFFFF',
                    border: '1px solid #DDDAD1',
                    borderRadius: 22,
                    padding: '24px 22px',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12, background: '#F7F4EE',
                      border: '1px solid #E8E4DB', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', marginBottom: 16, color: '#3D4A40',
                    }}>
                      <Icon size={20} />
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#182219', marginBottom: 8, lineHeight: 1.3 }}>{b.title}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.75, color: '#5E6A60', margin: 0 }}>{b.description}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Brand/Company banner */}
        <Reveal delay={0.1}>
          <div className="brand-banner" style={{
            marginTop: 40,
            background: '#182219',
            color: '#F7F4EE',
            borderRadius: 28,
            padding: '36px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 32,
            flexWrap: 'wrap',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div aria-hidden="true" style={{ position: 'absolute', right: -40, top: -40, width: 240, height: 240, borderRadius: '50%', background: 'rgba(201,240,106,0.14)', filter: 'blur(5px)' }} />
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', position: 'relative', zIndex: 1, maxWidth: 760 }}>
              <div style={{ width: 54, height: 54, borderRadius: 16, background: 'rgba(201,240,106,0.14)', border: '1px solid rgba(201,240,106,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Handshake size={24} color="#C9F06A" />
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9F06A', marginBottom: 10 }}>For companies & brands</p>
                <h3 className="serif" style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', lineHeight: 1.15, marginBottom: 12, fontWeight: 400, color: '#F7F4EE' }}>
                  Want real reach with real talent?
                </h3>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: '#C5CEC2', margin: 0, maxWidth: 620 }}>
                  Partner with InteractUp for national events, youth engagement, market research, and pan-India live audits — powered by 6,000+ students across 45+ campuses.
                </p>
              </div>
            </div>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-primary-volt"
              style={{ position: 'relative', zIndex: 1 }}
            >
              Let's collaborate <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .partner-top { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 640px) {
          .partner-benefits { grid-template-columns: 1fr !important; }
          .brand-banner { padding: 28px 22px !important; }
        }
      `}</style>
    </section>
  );
}
