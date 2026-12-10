import { ArrowUpRight, Play, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { publicImage } from '../utils/assets';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="hero" style={{ position: 'relative', paddingTop: 124, paddingBottom: 0, overflow: 'hidden', background: '#F7F4EE' }}>
      {/* Background decorative elements */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -120, right: -100, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, #DFF2A3 0%, rgba(223,242,163,0.0) 70%)', filter: 'blur(10px)' }} />
        <div style={{ position: 'absolute', bottom: 80, left: -80, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle at 70% 70%, #FDE0D8 0%, rgba(253,224,216,0.0) 72%)' }} />
        {/* subtle grid */}
        <svg style={{ position: 'absolute', top: 0, right: 0, width: '55%', height: '100%', opacity: 0.28 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroGrid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#C9CFC4" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>
      </div>

      <div className="container-shell hero-grid">
        {/* Left */}
        <div className="hero-left" style={{ position: 'relative', zIndex: 2, paddingTop: 28, paddingBottom: 40 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: '#FFFFFF', border: '1px solid #DCD8CF', borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3D4A40' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7CB85A', boxShadow: '0 0 0 4px rgba(124,184,90,0.15)' }} />
              A national youth ecosystem
            </span>
            <span style={{ fontSize: 13, color: '#5E6A60', fontWeight: 500 }}>
              6,000+ members · 45+ campuses
            </span>
          </motion.div>

          <motion.h1
            className="display-hero"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            style={{ color: '#182219', marginBottom: 28, maxWidth: 760 }}
          >
            Start small.
            <br />
            <span style={{ position: 'relative', display: 'inline-block', color: '#3F5A3A' }}>
              Go <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>national.</span>
              <svg aria-hidden="true" style={{ position: 'absolute', left: -4, bottom: '0.08em', width: '104%', height: '0.42em', zIndex: -1 }} viewBox="0 0 400 60" preserveAspectRatio="none">
                <path d="M5 45 Q 100 20, 200 38 T 395 28" fill="none" stroke="#C9F06A" strokeWidth="18" strokeLinecap="round" opacity="0.85" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.16 }}
            style={{ fontSize: 19, lineHeight: 1.8, color: '#4A5850', maxWidth: 600, marginBottom: 36 }}
          >
            InteractUp is a free, student-powered community where you conquer stage fear, build real-world skills, work on live industry projects, and find the people who push you forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
            style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 36 }}
          >
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Join the community
              <ArrowUpRight size={18} />
            </a>
            <a href="#competitions" onClick={(e) => handleScroll(e, '#competitions')} className="btn-outline">
              <Play size={16} style={{ fill: 'currentColor' }} />
              See what's happening
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.36 }}
            style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 2 }}>
              {[
                { bg: '#DCECCF', letter: 'S' },
                { bg: '#F7DCC8', letter: 'A' },
                { bg: '#D4E6F2', letter: 'R' },
                { bg: '#F0E3B8', letter: 'M' },
              ].map((a, i) => (
                <div
                  key={i}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: a.bg,
                    border: '2px solid #F7F4EE',
                    marginLeft: i === 0 ? 0 : -10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#3D4A40',
                  }}
                >
                  {a.letter}
                </div>
              ))}
              <div style={{
                width: 36, height: 36, borderRadius: '50%', background: '#182219', color: '#C9F06A',
                border: '2px solid #F7F4EE', marginLeft: -10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800,
              }}>6k+</div>
            </div>
            <p style={{ fontSize: 14, color: '#5E6A60', lineHeight: 1.6, margin: 0 }}>
              Trusted by <span style={{ color: '#182219', fontWeight: 600 }}>6,000+ students, builders & professionals</span> across India
            </p>
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          style={{ position: 'relative', minHeight: 520 }}
        >
          <div className="hero-visual">
            {/* Main photo card */}
            <div className="hero-photo-main">
              <img
                src={publicImage('gallery-battle.png')}
                alt="Students participating in an InteractUp speaking battle"
                fetchpriority="high"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'saturate(0.72) contrast(1.02) brightness(0.98)' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(24,34,25,0.55) 0%, rgba(24,34,25,0.0) 45%)' }} />
              <div style={{ position: 'absolute', left: 24, bottom: 24, right: 24, color: '#F7F4EE' }}>
                <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8, color: '#D7E6C8' }}>Real people. Real stages.</p>
                <p className="serif" style={{ fontSize: 28, lineHeight: 1.15, margin: 0 }}>Where stage fear meets its match.</p>
              </div>
            </div>

            {/* Floating card: free */}
            <div className="hero-float hero-float-free hero-float-anim-a">
              <div style={{ width: 44, height: 44, borderRadius: 14, background: '#C9F06A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Star size={22} color="#182219" fill="#182219" />
              </div>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#182219', margin: 0, lineHeight: 1.2 }}>100% free</p>
                <p style={{ fontSize: 12, color: '#5E6A60', margin: 0, marginTop: 3 }}>Always. For everyone.</p>
              </div>
            </div>

            {/* Floating card: campuses */}
            <div className="hero-float hero-float-campus hero-float-anim-b">
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#5E6A60', marginBottom: 10 }}>Pan-India reach</p>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 10 }}>
                <span className="serif" style={{ fontSize: 44, lineHeight: 0.9, color: '#182219' }}>45+</span>
                <span style={{ fontSize: 14, color: '#4A5850', lineHeight: 1.4, paddingBottom: 4 }}>campus<br />chapters</span>
              </div>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {['Delhi', 'Mumbai', 'Bengaluru', 'Pune', '+more'].map((c) => (
                  <span key={c} style={{ fontSize: 10, fontWeight: 600, padding: '5px 8px', background: '#F2EFE8', color: '#4A5850', borderRadius: 999 }}>{c}</span>
                ))}
              </div>
            </div>

            {/* Accent quote card */}
            <div className="hero-float-quote">
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#5A6B52', marginBottom: 10 }}>The belief</p>
              <p className="serif" style={{ fontSize: 24, lineHeight: 1.25, color: '#182219', margin: 0 }}>
                "You don't have to be great to start."
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div style={{ borderTop: '1px solid #D9D5CB', borderBottom: '1px solid #D9D5CB', background: '#FBF9F5', padding: '18px 0', marginTop: 24, position: 'relative', zIndex: 2 }}>
        <div className="marquee-track" aria-label="InteractUp values">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} style={{ display: 'flex', alignItems: 'center', gap: 28, paddingRight: 28, flexShrink: 0 }}>
              {[
                'Public Speaking',
                'Leadership',
                'Live Projects',
                'National Competitions',
                'Campus Chapters',
                'Startup Lab',
                'Global Meets',
                '100% Free',
                'Real Community',
              ].map((item, i) => (
                <span key={`${dup}-${i}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 28, whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.01em', color: '#3D4A40' }}>{item}</span>
                  <span style={{ width: 6, height: 6, background: '#C9F06A', borderRadius: '50%', flexShrink: 0, boxShadow: '0 0 0 3px rgba(201,240,106,0.25)' }} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          gap: 24px;
          align-items: end;
          min-height: calc(100vh - 140px);
        }
        .hero-visual {
          position: relative;
          width: 100%;
          height: 640px;
          max-height: 72vh;
        }
        .hero-photo-main {
          position: absolute;
          top: 0;
          right: 0;
          width: 78%;
          height: 82%;
          border-radius: 28px;
          overflow: hidden;
          background: #DAD6CD;
          box-shadow: 0 20px 60px rgba(24, 34, 25, 0.12);
        }
        .hero-float {
          position: absolute;
          background: #FFFFFF;
          border: 1px solid #E5E1D8;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(24, 34, 25, 0.08);
          z-index: 3;
        }
        .hero-float-free {
          top: 38px;
          left: 0;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .hero-float-campus {
          bottom: 60px;
          left: 2%;
          padding: 22px 22px 18px;
          width: 240px;
        }
        .hero-float-quote {
          position: absolute;
          right: 0;
          bottom: 10px;
          width: 260px;
          padding: 24px;
          background: #EEF5D6;
          border: 1px solid #DCE8BE;
          border-radius: 24px;
          z-index: 3;
          box-shadow: 0 10px 30px rgba(24, 34, 25, 0.06);
        }
        @media (max-width: 1180px) {
          .hero-grid {
            grid-template-columns: 1fr;
            min-height: auto;
            gap: 10px;
          }
          .hero-right { min-height: auto !important; }
          .hero-visual {
            height: 580px;
            max-height: none;
            max-width: 760px;
            margin: 0 auto;
          }
        }
        @keyframes floatA { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes floatB { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(8px); } }
        .hero-float-anim-a { animation: floatA 5s ease-in-out infinite; }
        .hero-float-anim-b { animation: floatB 6s ease-in-out infinite; }
        @media (max-width: 720px) {
          .hero-visual {
            height: auto;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .hero-photo-main {
            position: relative;
            width: 100%;
            height: 380px;
            right: auto;
            top: auto;
          }
          .hero-float-free,
          .hero-float-campus,
          .hero-float-quote {
            position: relative;
            top: auto; left: auto; right: auto; bottom: auto;
            width: 100%;
            animation: none !important;
          }
          .hero-float-campus { width: 100%; }
        }
        @media (max-width: 480px) {
          .hero-photo-main { height: 300px; }
        }
      `}</style>
    </section>
  );
}
