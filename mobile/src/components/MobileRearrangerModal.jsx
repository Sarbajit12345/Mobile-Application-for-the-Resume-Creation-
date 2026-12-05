import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Eye, EyeOff, RotateCcw, Sparkles, Layers, GripVertical, X, Zap } from 'lucide-react';

/**
 * Mobile Section Order & Rearrange Manager with Drag-and-Drop,
 * Top/Up/Down/Bottom buttons, Visibility toggles, and Smart ATS Presets.
 */
export default function MobileRearrangerModal({
  isOpen,
  onClose,
  sectionOrder,
  onUpdateSectionOrder,
  customSections = []
}) {
  const [draggedIdx, setDraggedIdx] = useState(null);

  if (!isOpen) return null;

  const defaultSections = [
    { id: 'summary', name: 'Executive Summary', icon: '📝' },
    { id: 'expertise', name: 'Core Expertise', icon: '⚡' },
    { id: 'categorizedSkills', name: 'Categorized Skills', icon: '🧠' },
    { id: 'toolsAndTech', name: 'Tools & Tech Stack', icon: '🛠️' },
    { id: 'technicalExposure', name: 'Technical Exposure', icon: '💻' },
    { id: 'experiences', name: 'Work Experience', icon: '💼' },
    { id: 'projects', name: 'Key Projects', icon: '🚀' },
    { id: 'keyAchievements', name: 'Key Achievements', icon: '🏆' },
    { id: 'education', name: 'Education', icon: '🎓' },
    ...customSections.map(c => ({ id: c.id, name: `✨ ${c.heading}`, icon: '✨' }))
  ];

  const activeOrder = sectionOrder && sectionOrder.length > 0
    ? sectionOrder
    : defaultSections.map(s => ({ ...s, visible: true }));

  const move = (from, to) => {
    if (to < 0 || to >= activeOrder.length || from === to) return;
    const copy = [...activeOrder];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    onUpdateSectionOrder(copy);
  };

  const toggleVisible = (idx) => {
    onUpdateSectionOrder(activeOrder.map((s, i) => i === idx ? { ...s, visible: s.visible === false } : s));
  };

  const presets = [
    {
      id: 'executive',
      title: 'Executive & Management (Target)',
      desc: 'Summary → Expertise → Experience → Projects',
      orderIds: ['summary', 'expertise', 'experiences', 'projects', 'toolsAndTech', 'categorizedSkills', 'keyAchievements', 'education']
    },
    {
      id: 'technical',
      title: 'Technical & Developer Focus',
      desc: 'Summary → Tools & Tech → Projects → Experience',
      orderIds: ['summary', 'toolsAndTech', 'technicalExposure', 'projects', 'experiences', 'expertise', 'categorizedSkills', 'education']
    },
    {
      id: 'ats',
      title: 'ATS High-Score Standard',
      desc: 'Linear parser sequence for maximum ATS match',
      orderIds: ['summary', 'experiences', 'projects', 'expertise', 'toolsAndTech', 'categorizedSkills', 'education', 'keyAchievements']
    },
    {
      id: 'academic',
      title: 'Graduate & Transition Format',
      desc: 'Summary → Education → Projects → Skills',
      orderIds: ['summary', 'education', 'projects', 'toolsAndTech', 'expertise', 'experiences', 'categorizedSkills', 'keyAchievements']
    }
  ];

  const applyPreset = (preset) => {
    const map = new Map(activeOrder.map(s => [s.id, s]));
    const reordered = [];
    preset.orderIds.forEach(id => {
      if (map.has(id)) {
        reordered.push({ ...map.get(id), visible: true });
        map.delete(id);
      }
    });
    map.forEach(s => reordered.push({ ...s, visible: true }));
    onUpdateSectionOrder(reordered);
  };

  return (
    <div className="full-sheet">
      <header className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#818cf8', fontWeight: 800, fontSize: '0.95rem' }}>
          <Layers size={18} /> Rearrange Resume Headings
        </div>
        <button
          onClick={onClose}
          style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.35rem 0.7rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
          Done
        </button>
      </header>

      <div className="mobile-content" style={{ paddingBottom: '2rem' }}>
        {/* Smart Format Presets */}
        <div style={{ background: '#151d30', border: '1px dashed rgba(168,85,247,0.45)', borderRadius: '12px', padding: '0.9rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc', fontSize: '0.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            <Sparkles size={14} /> SMART FORMAT SUGGESTIONS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {presets.map(p => (
              <div
                key={p.id}
                onClick={() => applyPreset(p)}
                style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.65rem 0.75rem', cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', fontWeight: 700, color: 'white' }}>
                  <span>{p.title}</span>
                  <Zap size={12} style={{ color: '#a855f7' }} />
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.15rem' }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Drag & Drop Heading Cards */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#38bdf8' }}>DRAG OR TAP TO REORDER ({activeOrder.length})</span>
          <button
            onClick={() => onUpdateSectionOrder(defaultSections.map(s => ({ ...s, visible: true })))}
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {activeOrder.map((sec, idx) => {
            const isVisible = sec.visible !== false;
            return (
              <div
                key={sec.id}
                draggable
                onDragStart={() => setDraggedIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => { move(draggedIdx, idx); setDraggedIdx(null); }}
                style={{
                  background: draggedIdx === idx ? 'rgba(99,102,241,0.28)' : '#151d30',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px', padding: '0.65rem 0.75rem',
                  opacity: isVisible ? 1 : 0.5,
                  display: 'flex', flexDirection: 'column', gap: '0.45rem'
                }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', fontWeight: 700 }}>
                    <GripVertical size={15} style={{ color: '#818cf8' }} />
                    <span style={{ color: '#818cf8', fontSize: '0.75rem' }}>#{idx + 1}</span>
                    <span>{sec.icon} {sec.name}</span>
                  </div>
                  <button
                    onClick={() => toggleVisible(idx)}
                    style={{
                      background: isVisible ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)',
                      border: 'none', color: isVisible ? '#10b981' : '#ef4444',
                      padding: '0.2rem 0.5rem', borderRadius: '5px', fontSize: '0.7rem', fontWeight: 700,
                      display: 'inline-flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer'
                    }}>
                    {isVisible ? <Eye size={12} /> : <EyeOff size={12} />} {isVisible ? 'Show' : 'Hidden'}
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button onClick={() => move(idx, 0)} disabled={idx === 0} className="m-word-btn" style={{ flex: 1, color: idx === 0 ? '#475569' : '#38bdf8' }}>Top</button>
                  <button onClick={() => move(idx, idx - 1)} disabled={idx === 0} className="m-word-btn" style={{ flex: 1, color: idx === 0 ? '#475569' : 'white' }}><ArrowUp size={12} /> Up</button>
                  <button onClick={() => move(idx, idx + 1)} disabled={idx === activeOrder.length - 1} className="m-word-btn" style={{ flex: 1, color: idx === activeOrder.length - 1 ? '#475569' : 'white' }}><ArrowDown size={12} /> Down</button>
                  <button onClick={() => move(idx, activeOrder.length - 1)} disabled={idx === activeOrder.length - 1} className="m-word-btn" style={{ flex: 1, color: idx === activeOrder.length - 1 ? '#475569' : '#38bdf8' }}>Bottom</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
