import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { publicImage } from '../utils/assets';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth > 980) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const handleNav = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: 'smooth' });
      }
      setOpen(false);
    }
  };

  return (
    <header
      className="nav-wrap"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'background-color 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease',
        background: scrolled || open ? 'rgba(247, 244, 238, 0.96)' : 'rgba(247, 244, 238, 0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: scrolled ? '0 1px 0 rgba(24,34,25,0.08)' : 'none',
      }}
    >
      <div className="container-shell nav-inner" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 76,
        gap: 24,
      }}>
        <a href="#top" onClick={(e) => handleNav(e, '#top')} style={{ display: 'inline-flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
          <img src={publicImage('logo.png')} alt="InteractUp logo" style={{ width: 42, height: 42, objectFit: 'contain' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: '0.08em', color: '#182219' }}>INTERACTUP</span>
            <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.22em', color: '#5E6A60', marginTop: 4, textTransform: 'uppercase' }}>Accelerating Potential</span>
          </div>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a
            href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary nav-cta"
            style={{ padding: '12px 22px', fontSize: 14 }}
          >
            Join the community
            <ArrowUpRight size={16} />
          </a>
          <button
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            style={{
              width: 46,
              height: 46,
              borderRadius: 12,
              border: '1.5px solid #D9D5CB',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#182219',
              background: 'transparent',
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="mobile-menu-enter" style={{
          borderTop: '1px solid #E5E1D8',
          background: 'rgba(247, 244, 238, 0.98)',
          padding: '18px 0 28px',
        }}>
          <div className="container-shell" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                style={{
                  padding: '14px 0',
                  fontSize: 16,
                  fontWeight: 500,
                  color: '#182219',
                  borderBottom: '1px solid #EBE7DE',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: 16, justifyContent: 'center' }}
            >
              Join the community <ArrowUpRight size={16} />
            </a>
            <a
              href="https://www.linkedin.com/company/interactup/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ justifyContent: 'center' }}
            >
              Follow on LinkedIn
            </a>
          </div>
        </div>
      )}

      <style>{`
        .nav-desktop {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .nav-link {
          font-size: 14px;
          font-weight: 500;
          color: #3D4A40;
          transition: color 0.2s ease;
          position: relative;
          padding: 6px 0;
        }
        .nav-link:hover {
          color: #182219;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: #C9F06A;
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .nav-link:hover::after {
          transform: scaleX(1);
        }
        @media (max-width: 980px) {
          .nav-desktop { display: none !important; }
          .nav-cta { display: none !important; }
          .nav-toggle { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
