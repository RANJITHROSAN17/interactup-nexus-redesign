import { ArrowUpRight, Linkedin, MessageCircle, Heart } from 'lucide-react';
import { publicImage } from '../utils/assets';

const FOOTER_LINKS = {
  explore: [
    { label: 'The Movement', href: '#about' },
    { label: 'Programs', href: '#initiatives' },
    { label: 'Competitions', href: '#competitions' },
    { label: 'Impact', href: '#impact' },
    { label: 'Stories', href: '#stories' },
  ],
  audiences: [
    { label: 'For Students', href: '#about' },
    { label: 'For Colleges', href: '#partners' },
    { label: 'For Companies & Brands', href: '#partners' },
    { label: 'Live Projects', href: '#live-projects' },
    { label: 'Join the Community', href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0', external: true },
  ],
};

export default function Footer() {
  const handleNav = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer style={{ background: '#141C16', color: '#D8E0D5', padding: '64px 0 28px' }}>
      <div className="container-shell">
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 0.5fr) minmax(0, 0.6fr) minmax(0, 0.7fr)', gap: 40, paddingBottom: 36, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <img src={publicImage('logo.png')} alt="InteractUp logo" style={{ width: 44, height: 44, objectFit: 'contain' }} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: '0.08em', color: '#F7F4EE' }}>INTERACTUP</span>
                <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.22em', color: '#93A090', marginTop: 4, textTransform: 'uppercase' }}>Accelerating Potential</span>
              </div>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#AAB7A6', maxWidth: 340, marginBottom: 22 }}>
              A national-level youth ecosystem empowering students, professionals, and builders to speak boldly, lead confidently, and create real-world impact.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href="https://www.linkedin.com/company/interactup/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on LinkedIn"
                style={{ width: 42, height: 42, borderRadius: 12, border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F7F4EE', transition: 'all 0.2s ease' }}
                className="footer-social"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join InteractUp on WhatsApp"
                style={{ width: 42, height: 42, borderRadius: 12, border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F7F4EE', transition: 'all 0.2s ease' }}
                className="footer-social"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#93A090', marginBottom: 18 }}>Explore</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FOOTER_LINKS.explore.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={(e) => handleNav(e, l.href)} className="footer-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Audiences */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#93A090', marginBottom: 18 }}>For you</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FOOTER_LINKS.audiences.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => !l.external && handleNav(e, l.href)}
                    target={l.external ? '_blank' : undefined}
                    rel={l.external ? 'noopener noreferrer' : undefined}
                    className="footer-link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#93A090', marginBottom: 18 }}>Start today</p>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: '#AAB7A6', marginBottom: 20 }}>
              Free to join. Open to every stream, every city, every ambition.
            </p>
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-primary-volt"
              style={{ padding: '14px 22px', fontSize: 14 }}
            >
              Join the community <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, paddingTop: 22, flexWrap: 'wrap' }}>
          <p style={{ fontSize: 13, color: '#7E8A7C', margin: 0 }}>
            © {new Date().getFullYear()} InteractUp. All rights reserved.
          </p>
          <p style={{ fontSize: 13, color: '#7E8A7C', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            Made with <Heart size={13} color="#C9F06A" fill="#C9F06A" /> for the next generation of leaders.
          </p>
        </div>
      </div>

      <style>{`
        .footer-link {
          font-size: 14px;
          color: #B8C4B5;
          text-decoration: none;
          transition: color 0.2s ease;
          line-height: 1.5;
        }
        .footer-link:hover {
          color: #F7F4EE;
        }
        .footer-social:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.28) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 1000px) {
          .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </footer>
  );
}
