import React from 'react';
import ExecutiveSplitTemplate from './ExecutiveSplitTemplate';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

/**
 * Renders the resume preview according to the selected templateId,
 * respecting dynamic sectionOrder and customSections across all templates.
 */
export default function ResumePreview({ resumeData, templateId = 'executive-split' }) {
  if (templateId === 'executive-split') {
    return <ExecutiveSplitTemplate resumeData={resumeData} />;
  }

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

  const theme = {
    'modern-minimal': { accent: '#4f46e5', headerBg: 'transparent', borderStyle: '1px solid #e2e8f0', titleFont: "'Outfit', sans-serif" },
    'tech-bold': { accent: '#0f766e', headerBg: '#0f172a', headerText: '#ffffff', borderStyle: '2px solid #0f766e', titleFont: "'Plus Jakarta Sans', sans-serif" },
    'ats-classic': { accent: '#1e293b', headerBg: 'transparent', borderStyle: '1px solid #0f172a', titleFont: "'Times New Roman', serif" }
  }[templateId] || { accent: '#4f46e5', headerBg: 'transparent', borderStyle: '1px solid #e2e8f0', titleFont: "'Outfit', sans-serif" };

  const accentColor = personalDetails.nameColor || theme.accent;
  const isDarkHeader = templateId === 'tech-bold';

  const sectionRenderers = {
    summary: () => personalDetails.summary ? (
      <div key="summary" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Executive Summary
        </h2>
        <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: '#334155', whiteSpace: 'pre-line', textAlign: personalDetails.summaryAlign || 'left' }}>
          {personalDetails.summary}
        </p>
      </div>
    ) : null,

    expertise: () => expertise.length > 0 ? (
      <div key="expertise" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Core Expertise
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {expertise.map((item, i) => (
            <span key={i} style={{ fontSize: '0.8rem', background: '#f1f5f9', color: '#0f172a', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 600 }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    ) : null,

    categorizedSkills: () => categorizedSkills.length > 0 ? (
      <div key="categorizedSkills" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Skills
        </h2>
        {categorizedSkills.map((cat, idx) => (
          <div key={idx} style={{ fontSize: '0.84rem', marginBottom: '0.35rem', color: '#334155' }}>
            <strong style={{ color: '#0f172a' }}>{cat.category}:</strong> {cat.items?.join(', ')}
          </div>
        ))}
      </div>
    ) : null,

    toolsAndTech: () => toolsAndTech.length > 0 ? (
      <div key="toolsAndTech" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Tools & Technologies
        </h2>
        <p style={{ fontSize: '0.84rem', color: '#334155' }}>{toolsAndTech.join(' • ')}</p>
      </div>
    ) : null,

    technicalExposure: () => technicalExposure.length > 0 ? (
      <div key="technicalExposure" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Technical Exposure
        </h2>
        <p style={{ fontSize: '0.84rem', color: '#334155' }}>{technicalExposure.join(' • ')}</p>
      </div>
    ) : null,

    experiences: () => experiences.length > 0 ? (
      <div key="experiences" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
          Professional Experience
        </h2>
        {experiences.map((exp, idx) => (
          <div key={exp.id || idx} style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>
              <span>{exp.role}</span>
              <span style={{ color: accentColor, fontSize: '0.82rem' }}>{exp.dates}</span>
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569', marginBottom: '0.35rem' }}>{exp.company}</div>
            {exp.keyContributions?.length > 0 && (
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.84rem', lineHeight: 1.5, color: '#334155' }}>
                {exp.keyContributions.map((kc, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{kc}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    ) : null,

    projects: () => projects.length > 0 ? (
      <div key="projects" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.6rem' }}>
          Project Experience
        </h2>
        {projects.map((proj, idx) => (
          <div key={proj.id || idx} style={{ marginBottom: '0.8rem' }}>
            <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>
              {proj.name} {proj.subtitle && <span style={{ fontWeight: 600, color: '#64748b' }}>({proj.subtitle})</span>}
            </div>
            {proj.points?.length > 0 && (
              <ul style={{ paddingLeft: '1.2rem', marginTop: '0.25rem', fontSize: '0.83rem', lineHeight: 1.5, color: '#334155' }}>
                {proj.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    ) : null,

    keyAchievements: () => keyAchievements.length > 0 ? (
      <div key="keyAchievements" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Key Achievements
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 700, color: '#1e293b' }}>
          {keyAchievements.map((ach, i) => <div key={i}>{ach.icon} {ach.text}</div>)}
        </div>
      </div>
    ) : null,

    education: () => education.length > 0 ? (
      <div key="education" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem' }}>
          Education
        </h2>
        {education.map((edu, idx) => (
          <div key={idx} style={{ fontSize: '0.84rem', marginBottom: '0.4rem' }}>
            <strong style={{ color: '#0f172a' }}>{edu.degree}</strong> — {edu.fieldOfStudy} | {edu.institution} ({edu.dates})
          </div>
        ))}
      </div>
    ) : null
  };

  customSections.forEach(sec => {
    sectionRenderers[sec.id] = () => (
      <div key={sec.id} style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '0.95rem', fontWeight: 800, color: sec.fontColor || accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: theme.borderStyle, paddingBottom: '0.25rem', marginBottom: '0.5rem', textAlign: sec.alignment || 'left' }}>
          {sec.heading}
        </h2>
        {sec.format === 'paragraph' ? (
          <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#334155', whiteSpace: 'pre-line', textAlign: sec.alignment || 'left' }}>
            {sec.paragraphText}
          </p>
        ) : (
          <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.84rem', lineHeight: 1.5, color: '#334155', textAlign: sec.alignment || 'left' }}>
            {sec.bullets?.map((b, i) => <li key={i} style={{ marginBottom: '0.2rem' }}>{b}</li>)}
          </ul>
        )}
      </div>
    );
  });

  const defaultIds = ['summary', 'experiences', 'projects', 'expertise', 'toolsAndTech', 'categorizedSkills', 'keyAchievements', 'education', ...customSections.map(c => c.id)];
  const orderedIds = sectionOrder && sectionOrder.length > 0
    ? sectionOrder.filter(s => s.visible !== false).map(s => s.id)
    : defaultIds;

  return (
    <div
      className={`resume-paper template-${templateId}`}
      id="resume-preview-document"
      style={{
        background: 'white', color: '#1e293b', padding: '2.5rem', borderRadius: '4px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)', fontFamily: "'Inter', sans-serif",
        minHeight: '1050px'
      }}>
      {/* Header */}
      <div style={{
        textAlign: personalDetails.alignment || 'center',
        background: theme.headerBg,
        color: isDarkHeader ? theme.headerText : '#0f172a',
        padding: isDarkHeader ? '1.5rem' : '0 0 1rem 0',
        borderRadius: isDarkHeader ? '8px' : 0,
        borderBottom: isDarkHeader ? 'none' : `2px solid ${accentColor}`,
        marginBottom: '1.5rem'
      }}>
        <h1 style={{ fontFamily: theme.titleFont, fontSize: '2.1rem', fontWeight: 800, color: isDarkHeader ? '#ffffff' : accentColor, letterSpacing: '0.06em', textTransform: 'uppercase', margin: 0 }}>
          {personalDetails.fullName || 'SARBAJIT BEHERA'}
        </h1>
        <p style={{ color: isDarkHeader ? '#5eead4' : accentColor, fontWeight: 600, fontSize: '0.95rem', marginTop: '0.3rem' }}>
          {personalDetails.designation || personalDetails.jobTitle || 'Professional Title'}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: personalDetails.alignment === 'left' ? 'flex-start' : 'center', gap: '1rem', fontSize: '0.8rem', color: isDarkHeader ? '#cbd5e1' : '#475569', marginTop: '0.6rem' }}>
          {personalDetails.email && <span><Mail size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{personalDetails.email}</span>}
          {personalDetails.phone && <span><Phone size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{personalDetails.phone}</span>}
          {personalDetails.location && <span><MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{personalDetails.location}</span>}
          {personalDetails.linkedin && <span><Linkedin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />{personalDetails.linkedin}</span>}
        </div>
      </div>

      {/* Dynamic Sections */}
      {orderedIds.map(id => sectionRenderers[id] ? sectionRenderers[id]() : null)}
    </div>
  );
}
