import React, { useState } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Sparkles, ChevronDown, Zap } from 'lucide-react';

/**
 * Compact Microsoft Word-style Rich Text Ribbon Toolbar for Mobile Inputs.
 */
export default function MobileWordToolbar({ onAction, onAiPolish }) {
  const [showVerbs, setShowVerbs] = useState(false);
  const actionVerbs = ['Spearheaded', 'Architected', 'Optimized', 'Delivered', 'Managed', 'Automated'];

  const trigger = (type, val = null) => {
    if (onAction) onAction(type, val);
  };

  return (
    <div className="m-word-bar">
      <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: '0.15rem', marginRight: '0.2rem' }}>
        <Zap size={10} /> WORD
      </span>

      <select
        defaultValue="Calibri"
        onChange={(e) => trigger('font-family', e.target.value)}
        style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontSize: '0.68rem', padding: '0.18rem 0.25rem', borderRadius: '4px' }}>
        <option value="Calibri">Calibri</option>
        <option value="Arial">Arial</option>
        <option value="Times New Roman">Times</option>
        <option value="Inter">Inter</option>
      </select>

      <button type="button" className="m-word-btn" title="Bold" onClick={() => trigger('bold')}>
        <Bold size={12} />
      </button>
      <button type="button" className="m-word-btn" title="Italic" onClick={() => trigger('italic')}>
        <Italic size={12} />
      </button>
      <button type="button" className="m-word-btn" title="Underline" onClick={() => trigger('underline')}>
        <Underline size={12} />
      </button>
      <button type="button" className="m-word-btn" title="Bullets" onClick={() => trigger('bullet')}>
        <List size={12} />
      </button>
      <button type="button" className="m-word-btn" title="Numbering" onClick={() => trigger('number')}>
        <ListOrdered size={12} />
      </button>

      <select
        defaultValue=""
        onChange={(e) => trigger('case', e.target.value)}
        style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontSize: '0.68rem', padding: '0.18rem 0.25rem', borderRadius: '4px' }}>
        <option value="" disabled>Aa</option>
        <option value="uppercase">UPPER</option>
        <option value="lowercase">lower</option>
        <option value="titlecase">Title</option>
      </select>

      <div style={{ position: 'relative' }}>
        <button
          type="button"
          className="m-word-btn"
          style={{ color: '#818cf8', border: '1px solid rgba(99,102,241,0.35)' }}
          onClick={() => setShowVerbs(!showVerbs)}>
          +Verb <ChevronDown size={10} />
        </button>
        {showVerbs && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, marginTop: '3px', background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.18)', borderRadius: '6px', padding: '0.25rem',
            zIndex: 120, minWidth: '110px', boxShadow: '0 8px 20px rgba(0,0,0,0.6)'
          }}>
            {actionVerbs.map(v => (
              <button
                key={v}
                type="button"
                onClick={() => { trigger('insert-verb', v); setShowVerbs(false); }}
                style={{ display: 'block', width: '100%', textAlign: 'left', background: 'transparent', border: 'none', color: '#e2e8f0', fontSize: '0.72rem', padding: '0.25rem 0.4rem', cursor: 'pointer' }}>
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {onAiPolish && (
        <button
          type="button"
          onClick={onAiPolish}
          style={{
            marginLeft: 'auto', background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            border: 'none', color: 'white', padding: '0.2rem 0.45rem', borderRadius: '5px',
            fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.2rem'
          }}>
          <Sparkles size={10} /> AI
        </button>
      )}
    </div>
  );
}
