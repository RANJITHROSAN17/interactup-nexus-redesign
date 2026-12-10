import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from '../components/Reveal';
import { FAQS } from '../data/content';

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <div style={{ borderBottom: '1px solid #D9D5CB' }}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${index}`}
        id={`faq-button-${index}`}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 20,
          padding: '22px 0',
          textAlign: 'left',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
        }}
      >
        <span style={{ fontSize: 18, lineHeight: 1.5, fontWeight: 600, color: '#182219', paddingRight: 10 }}>
          {item.q}
        </span>
        <span style={{
          width: 32, height: 32, borderRadius: 10, flexShrink: 0,
          background: isOpen ? '#182219' : '#F0EBE1',
          color: isOpen ? '#F7F4EE' : '#182219',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s ease',
          marginTop: 2,
        }}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${index}`}
            role="region"
            aria-labelledby={`faq-button-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontSize: 16, lineHeight: 1.85, color: '#5E6A60', margin: 0, paddingBottom: 24, maxWidth: 720 }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" style={{ padding: '100px 0', background: '#FBF9F5' }}>
      <div className="container-shell">
        <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)', gap: 56, alignItems: 'start' }}>
          <Reveal>
            <div>
              <span className="section-label" style={{ marginBottom: 18, display: 'inline-flex' }}>Good questions</span>
              <h2 className="display-section" style={{ color: '#182219', marginBottom: 20, maxWidth: 480 }}>
                A few things you
                <br />
                <span className="serif" style={{ fontStyle: 'italic', color: '#6A8F52' }}>might be wondering.</span>
              </h2>
              <p className="body-large" style={{ maxWidth: 400, marginBottom: 28 }}>
                If you're curious, you're already in the right place. Here's the short version.
              </p>
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: '#182219', borderBottom: '1.5px solid #C9F06A', paddingBottom: 4 }}
              >
                Still have questions? Say hi <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div style={{ borderTop: '1px solid #D9D5CB' }}>
              {FAQS.map((item, i) => (
                <FAQItem
                  key={i}
                  item={item}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .faq-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </section>
  );
}
