import React from 'react';
import { Download, Printer, X, MapPin, Phone, Mail, Linkedin } from 'lucide-react';

/**
 * Full-screen 100% solid opaque Document Preview & PDF Download Modal for Mobile.
 * Renders dynamically using active templateId, sectionOrder, and customSections.
 */
export default function MobilePreviewModal({ isOpen, onClose, resumeData, templateId, onSelectTemplate }) {
  if (!isOpen) return null;

  const {
    personalDetails = {},
    expertise = [],
    categorizedSkills = [],
    toolsAndTech = [],
    technicalExposure = [],
    keyAchievements = [],
    experiences = [],
    projects = [],
    education = [],
    customSections = [],
    sectionOrder = []
  } = resumeData;

  const accentMap = {
    'executive-split': '#1e3a8a',
    'modern-minimal': '#6366f1',
    'tech-bold': '#0f766e',
    'ats-classic': '#1e293b'
  };
  const accent = personalDetails.nameColor || accentMap[templateId] || '#1e3a8a';

  const renderSection = (id) => {
    switch (id) {
      case 'summary':
        return personalDetails.summary ? (
          <div key="summary" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Summary</h4>
            <p style={{ fontSize: '0.78rem', lineHeight: 1.5, color: '#334155', whiteSpace: 'pre-line', textAlign: personalDetails.summaryAlign || 'left' }}>{personalDetails.summary}</p>
          </div>
        ) : null;
      case 'expertise':
        return expertise.length > 0 ? (
          <div key="expertise" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Expertise</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {expertise.map((item, i) => (
                <span key={i} style={{ fontSize: '0.72rem', background: '#f1f5f9', color: '#1e293b', padding: '0.15rem 0.45rem', borderRadius: '4px', fontWeight: 600 }}>{item}</span>
              ))}
            </div>
          </div>
        ) : null;
      case 'categorizedSkills':
        return categorizedSkills.length > 0 ? (
          <div key="categorizedSkills" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Skills</h4>
            {categorizedSkills.map((cat, idx) => (
              <div key={idx} style={{ marginBottom: '0.4rem', fontSize: '0.74rem' }}>
                <strong style={{ color: '#0f172a' }}>{cat.category}: </strong>
                <span style={{ color: '#334155' }}>{cat.items?.join(', ')}</span>
              </div>
            ))}
          </div>
        ) : null;
      case 'toolsAndTech':
        return toolsAndTech.length > 0 ? (
          <div key="toolsAndTech" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Tools & Technologies</h4>
            <p style={{ fontSize: '0.74rem', color: '#334155' }}>{toolsAndTech.join(' • ')}</p>
          </div>
        ) : null;
      case 'technicalExposure':
        return technicalExposure.length > 0 ? (
          <div key="technicalExposure" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Technical Exposure</h4>
            <p style={{ fontSize: '0.74rem', color: '#334155' }}>{technicalExposure.join(' • ')}</p>
          </div>
        ) : null;
      case 'experiences':
        return experiences.length > 0 ? (
          <div key="experiences" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Professional Experience</h4>
            {experiences.map((exp, idx) => (
              <div key={idx} style={{ marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: 800, fontSize: '0.78rem', color: '#0f172a' }}>{exp.role}</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: accent }}>{exp.company} • {exp.dates}</div>
                {exp.keyContributions?.length > 0 && (
                  <ul style={{ paddingLeft: '1rem', marginTop: '0.25rem', fontSize: '0.74rem', color: '#334155', lineHeight: 1.45 }}>
                    {exp.keyContributions.map((kc, k) => <li key={k}>{kc}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ) : null;
      case 'projects':
        return projects.length > 0 ? (
          <div key="projects" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Projects</h4>
            {projects.map((p, idx) => (
              <div key={idx} style={{ marginBottom: '0.6rem' }}>
                <div style={{ fontWeight: 800, fontSize: '0.76rem', color: '#0f172a' }}>{p.name} {p.subtitle ? `(${p.subtitle})` : ''}</div>
                {p.points?.length > 0 && (
                  <ul style={{ paddingLeft: '1rem', marginTop: '0.2rem', fontSize: '0.73rem', color: '#334155' }}>
                    {p.points.map((pt, pi) => <li key={pi}>{pt}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ) : null;
      case 'keyAchievements':
        return keyAchievements.length > 0 ? (
          <div key="keyAchievements" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Key Achievements</h4>
            {keyAchievements.map((a, idx) => (
              <div key={idx} style={{ fontSize: '0.74rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.2rem' }}>{a.icon} {a.text}</div>
            ))}
          </div>
        ) : null;
      case 'education':
        return education.length > 0 ? (
          <div key="education" style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: accent, borderBottom: `1px solid ${accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Education</h4>
            {education.map((edu, idx) => (
              <div key={idx} style={{ fontSize: '0.74rem', marginBottom: '0.3rem' }}>
                <strong style={{ color: '#0f172a' }}>{edu.degree}</strong> — {edu.fieldOfStudy} ({edu.institution}, {edu.dates})
              </div>
            ))}
          </div>
        ) : null;
      default: {
        const custom = customSections.find(c => c.id === id);
        if (!custom) return null;
        return (
          <div key={custom.id} style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: custom.fontColor || accent, borderBottom: `1px solid ${custom.fontColor || accent}40`, paddingBottom: '0.2rem', marginBottom: '0.35rem', textTransform: 'uppercase', textAlign: custom.alignment || 'left' }}>
              {custom.heading}
            </h4>
            {custom.format === 'paragraph' ? (
              <p style={{ fontSize: '0.76rem', color: '#334155', whiteSpace: 'pre-line', textAlign: custom.alignment || 'left' }}>{custom.paragraphText}</p>
            ) : (
              <ul style={{ paddingLeft: '1rem', fontSize: '0.74rem', color: '#334155', textAlign: custom.alignment || 'left' }}>
                {custom.bullets?.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            )}
          </div>
        );
      }
    }
  };

  const defaultIds = ['summary', 'expertise', 'experiences', 'projects', 'toolsAndTech', 'categorizedSkills', 'keyAchievements', 'education', ...customSections.map(c => c.id)];
  const orderedIds = sectionOrder && sectionOrder.length > 0
    ? sectionOrder.filter(s => s.visible !== false).map(s => s.id)
    : defaultIds;

  return (
    <div className="full-sheet">
      <header className="mobile-header no-print">
        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'white' }}>📄 Document Preview</div>
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <button
            onClick={() => window.print()}
            style={{ background: '#6366f1', border: 'none', color: 'white', padding: '0.35rem 0.65rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
            <Download size={13} /> PDF
          </button>
          <button
            onClick={onClose}
            style={{ background: 'rgba(239,68,68,0.2)', border: 'none', color: '#ef4444', padding: '0.35rem', borderRadius: '6px', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>
      </header>

      <div className="no-print" style={{ padding: '0.6rem 1rem', background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <select
          className="m-select"
          value={templateId}
          onChange={(e) => onSelectTemplate && onSelectTemplate(e.target.value)}
          style={{ padding: '0.45rem 0.6rem', fontSize: '0.8rem' }}>
          <option value="executive-split">Executive Split Layout (Target)</option>
          <option value="modern-minimal">Modern Minimalist Layout</option>
          <option value="tech-bold">Tech Innovator & Architect</option>
          <option value="ats-classic">ATS High-Score Classic</option>
        </select>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', background: '#0f172a' }}>
        <div style={{ background: 'white', color: '#0f172a', padding: '1.35rem', borderRadius: '6px', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
          {/* Resume Header */}
          <div style={{ textAlign: personalDetails.alignment || 'center', borderBottom: `2px solid ${accent}`, paddingBottom: '0.7rem', marginBottom: '0.9rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {personalDetails.fullName || 'SARBAJIT BEHERA'}
            </h2>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, color: accent, marginTop: '0.2rem' }}>
              {personalDetails.designation || 'Product Manager | ERP Specialist'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: personalDetails.alignment === 'left' ? 'flex-start' : 'center', gap: '0.6rem', fontSize: '0.68rem', color: '#475569', marginTop: '0.45rem' }}>
              {personalDetails.location && <span><MapPin size={10} style={{ verticalAlign: 'middle' }} /> {personalDetails.location}</span>}
              {personalDetails.phone && <span><Phone size={10} style={{ verticalAlign: 'middle' }} /> {personalDetails.phone}</span>}
              {personalDetails.email && <span><Mail size={10} style={{ verticalAlign: 'middle' }} /> {personalDetails.email}</span>}
            </div>
          </div>

          {/* Dynamic Ordered Sections */}
          {orderedIds.map(id => renderSection(id))}
        </div>
      </div>
    </div>
  );
}
