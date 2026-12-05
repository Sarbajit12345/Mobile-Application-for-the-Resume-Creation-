import React, { useState } from 'react';
import { Plus, X, AlignLeft, AlignCenter, AlignRight, Type, List } from 'lucide-react';
import MobileWordToolbar from './MobileWordToolbar';

/**
 * Mobile modal for adding a custom resume heading with Paragraph or Bullet Points format,
 * text alignment, heading color, and MS Word formatting toolbar.
 */
export default function MobileAddHeadingModal({ isOpen, onClose, onAddSection, onFormatText }) {
  const [heading, setHeading] = useState('');
  const [format, setFormat] = useState('bullets');
  const [paragraphText, setParagraphText] = useState('');
  const [bullets, setBullets] = useState(['']);
  const [alignment, setAlignment] = useState('left');
  const [fontColor, setFontColor] = useState('#1e3a8a');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!heading.trim()) return;
    onAddSection({
      id: `sec_${Date.now()}`,
      heading: heading.trim().toUpperCase(),
      format,
      paragraphText: paragraphText.trim(),
      bullets: bullets.filter(b => b.trim().length > 0),
      alignment,
      fontColor
    });
    setHeading('');
    setFormat('bullets');
    setParagraphText('');
    setBullets(['']);
    onClose();
  };

  return (
    <div className="full-sheet">
      <header className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#818cf8', fontWeight: 800, fontSize: '0.95rem' }}>
          <Plus size={18} /> Add Custom Heading
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
          <X size={20} />
        </button>
      </header>

      <form onSubmit={handleSubmit} className="mobile-content" style={{ paddingBottom: '2rem' }}>
        <div className="m-input-group">
          <span className="m-label">Heading Name / Title</span>
          <input
            className="m-input"
            placeholder="e.g. CERTIFICATIONS, LANGUAGES..."
            value={heading}
            onChange={e => setHeading(e.target.value)}
            required
          />
        </div>

        <div className="m-input-group">
          <span className="m-label">Display Format</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setFormat('paragraph')}
              style={{ flex: 1, padding: '0.55rem', borderRadius: '8px', border: 'none', background: format === 'paragraph' ? '#6366f1' : '#151d30', color: 'white', fontWeight: 700, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
              <Type size={14} /> Paragraph
            </button>
            <button
              type="button"
              onClick={() => setFormat('bullets')}
              style={{ flex: 1, padding: '0.55rem', borderRadius: '8px', border: 'none', background: format === 'bullets' ? '#6366f1' : '#151d30', color: 'white', fontWeight: 700, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
              <List size={14} /> Bullet Points
            </button>
          </div>
        </div>

        {format === 'paragraph' ? (
          <div className="m-input-group">
            <span className="m-label">Paragraph Details</span>
            <MobileWordToolbar
              onAction={(act, val) => onFormatText(paragraphText, setParagraphText, act, val)}
            />
            <textarea
              className="m-textarea"
              style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
              rows={5}
              placeholder="Write details..."
              value={paragraphText}
              onChange={e => setParagraphText(e.target.value)}
            />
          </div>
        ) : (
          <div className="m-input-group">
            <span className="m-label">Bullet Points</span>
            <MobileWordToolbar
              onAction={(act, val) => onFormatText(bullets.join('\n'), (txt) => setBullets(txt.split('\n')), act, val)}
            />
            <div style={{ background: '#151d30', padding: '0.65rem', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {bullets.map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.4rem' }}>
                  <input
                    className="m-input"
                    placeholder={`Bullet #${i + 1}`}
                    value={b}
                    onChange={e => setBullets(bullets.map((x, idx) => idx === i ? e.target.value : x))}
                  />
                  {bullets.length > 1 && (
                    <button type="button" onClick={() => setBullets(bullets.filter((_, idx) => idx !== i))} style={{ background: 'transparent', border: 'none', color: '#ef4444' }}>
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" onClick={() => setBullets([...bullets, ''])} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', color: 'white', padding: '0.45rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 700 }}>
                + Add Bullet
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div className="m-input-group">
            <span className="m-label">Alignment</span>
            <div style={{ display: 'flex', gap: '0.25rem' }}>
              {['left', 'center', 'right'].map(al => (
                <button
                  key={al}
                  type="button"
                  onClick={() => setAlignment(al)}
                  style={{ flex: 1, padding: '0.5rem', background: alignment === al ? '#6366f1' : '#151d30', color: 'white', border: 'none', borderRadius: '6px' }}>
                  {al === 'left' ? <AlignLeft size={14} /> : al === 'center' ? <AlignCenter size={14} /> : <AlignRight size={14} />}
                </button>
              ))}
            </div>
          </div>
          <div className="m-input-group">
            <span className="m-label">Heading Color</span>
            <select className="m-select" value={fontColor} onChange={e => setFontColor(e.target.value)}>
              <option value="#1e3a8a">Navy Blue</option>
              <option value="#0f172a">Classic Black</option>
              <option value="#4f46e5">Dark Indigo</option>
              <option value="#059669">Emerald</option>
            </select>
          </div>
        </div>

        <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', border: 'none', color: 'white', padding: '0.85rem', borderRadius: '10px', fontWeight: 800, fontSize: '0.9rem' }}>
          + Create Custom Section
        </button>
      </form>
    </div>
  );
}
