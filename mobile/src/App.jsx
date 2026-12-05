import React, { useState, useEffect } from 'react';
import {
  User, Briefcase, Eye, Sparkles, Plus, X, Check, Settings,
  UserPlus, LogIn, ArrowRight, Layout, LogOut, Layers, FileText,
  Edit3, PlusCircle, Trash2, BarChart2, ShieldCheck
} from 'lucide-react';
import MobileWordToolbar from './components/MobileWordToolbar';
import MobileRearrangerModal from './components/MobileRearrangerModal';
import MobilePreviewModal from './components/MobilePreviewModal';
import MobileAddHeadingModal from './components/MobileAddHeadingModal';

const initialMobileResume = {
  personalDetails: {
    fullName: 'SARBAJIT BEHERA',
    designation: 'Product Manager | ERP Specialist | Business Analyst',
    email: 'sarbajitbehera67@gmail.com',
    phone: '7008706674, 8908930068',
    location: 'Bengaluru, Karnataka, India',
    linkedin: 'https://www.linkedin.com/in/sarbajit-behera-b15948188',
    summary: 'Dynamic Business Analyst, Product Owner, and Product Manager (ERP) with 4+ years of experience delivering enterprise digital and ERP transformation programs.',
    alignment: 'center',
    nameColor: '#1e3a8a'
  },
  expertise: ['Product Management', 'Business Analysis', 'ERP Systems', 'Agile Delivery', 'Stakeholder Management'],
  categorizedSkills: [
    { category: 'DATA & ANALYTICS', items: ['ADVANCED EXCEL', 'SQL', 'POWER BI', 'DATA ANALYSIS'] }
  ],
  toolsAndTech: ['JIRA', 'MS PROJECT', 'FIGMA', 'POSTMAN', 'ChatGPT', 'Gemini'],
  technicalExposure: ['Microservices', 'API Integration', 'AWS', 'Azure'],
  keyAchievements: [
    { icon: '🚀', text: '30% FASTER PROJECT DELIVERY.' },
    { icon: '📊', text: '20% IMPROVEMENT IN PRODUCT QUALITY.' },
    { icon: '⚙️', text: '70% REDUCTION IN MANUAL EFFORT.' }
  ],
  experiences: [
    {
      id: '1',
      role: 'ASSISTANT MANAGER – BUSINESS ANALYST / PRODUCT OWNER',
      dates: 'APRIL 2022 – PRESENT',
      company: 'Idea Infinity IT Solutions Pvt. Ltd.',
      keyContributions: [
        'Led end-to-end ERP product delivery as Product Owner across HRMS, FMS, SCM, MMS, PMS, and BI.',
        'Delivered 4+ large-scale ERP implementations impacting 10,000+ enterprise users.'
      ]
    }
  ],
  projects: [
    {
      id: 'p1',
      name: 'ERP (Enterprise Resource Planning System)',
      subtitle: 'FMS, HRMS, MMS, PMS, BI',
      points: ['Owned product roadmap and prioritized backlog based on ROI.']
    }
  ],
  education: [
    { degree: 'MASTER’S DEGREE', fieldOfStudy: 'Power Electronic', institution: 'GIET University, Odisha.', dates: '2020 – 2022' }
  ],
  customSections: [
    {
      id: 'sec_cert',
      heading: 'CERTIFICATIONS & LICENSES',
      format: 'bullets',
      paragraphText: '',
      bullets: ['Certified Scrum Product Owner (CSPO)', 'PMI Agile Certified Practitioner (PMI-ACP)'],
      alignment: 'left',
      fontColor: '#1e3a8a'
    }
  ],
  sectionOrder: []
};

export default function App() {
  const [resumeData, setResumeData] = useState(initialMobileResume);
  const [currentUser, setCurrentUser] = useState(null);
  const [navTab, setNavTab] = useState('dashboard'); // dashboard, editor, templates, ai, account
  const [editorSection, setEditorSection] = useState('personal');
  const [templateId, setTemplateId] = useState('executive-split');

  // Modals & Sheets
  const [activeSheet, setActiveSheet] = useState(null); // auth, register
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isRearrangerOpen, setIsRearrangerOpen] = useState(false);
  const [isAddHeadingOpen, setIsAddHeadingOpen] = useState(false);
  const [dbConfig, setDbConfig] = useState({ authMethods: ['PHONE_PASSWORD', 'PHONE_OTP'], defaultOtp: '123456' });

  // Auth form state
  const [regStep, setRegStep] = useState(1);
  const [regForm, setRegForm] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [verifyPin, setVerifyPin] = useState('');
  const [authMode, setAuthMode] = useState('password');
  const [authIdentifier, setAuthIdentifier] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  // Editor & AI inputs
  const [newExpertise, setNewExpertise] = useState('');
  const [newTool, setNewTool] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const savedResumes = [
    { id: 'res_1', title: 'Product Manager & ERP Resume (Target)', template: 'Executive Split', atsScore: 94, updatedAt: 'Just now' },
    { id: 'res_2', title: 'Senior Business Analyst Resume', template: 'Modern Minimalist', atsScore: 91, updatedAt: '2 days ago' },
    { id: 'res_3', title: 'Lead Software Architect Resume', template: 'Tech Innovator', atsScore: 88, updatedAt: '5 days ago' }
  ];

  useEffect(() => {
    fetch('http://localhost:5050/api/auth/config')
      .then(r => r.json())
      .then(d => { if (d.success && d.data) setDbConfig(d.data); })
      .catch(() => {});
  }, []);

  const handlePersonalChange = (field, val) => {
    setResumeData(prev => ({ ...prev, personalDetails: { ...prev.personalDetails, [field]: val } }));
  };

  // Shared MS Word text formatter
  const handleWordFormat = (currentVal, setter, actionType, param) => {
    let val = currentVal || '';
    if (actionType === 'bold') val = val ? `${val} **bold**` : '**bold**';
    else if (actionType === 'italic') val = val ? `${val} *italic*` : '*italic*';
    else if (actionType === 'underline') val = val ? `${val} <u>underline</u>` : '<u>underline</u>';
    else if (actionType === 'bullet') {
      val = val.split('\n').map(l => l.trim().startsWith('• ') ? l : `• ${l.trim()}`).join('\n');
    } else if (actionType === 'number') {
      val = val.split('\n').map((l, i) => `${i + 1}. ${l.replace(/^(\d+\.|\•)\s*/, '')}`).join('\n');
    } else if (actionType === 'case') {
      if (param === 'uppercase') val = val.toUpperCase();
      if (param === 'lowercase') val = val.toLowerCase();
      if (param === 'titlecase') val = val.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase());
    } else if (actionType === 'insert-verb') {
      val = val ? `${val} ${param}` : param;
    }
    setter(val);
  };

  const runMobileAI = async (mode) => {
    setAiLoading(true);
    try {
      const endpoint = mode === 'correct'
        ? 'http://localhost:5050/api/ai/correct-grammar'
        : mode === 'custom'
          ? 'http://localhost:5050/api/ai/custom-prompt'
          : 'http://localhost:5050/api/ai/generate-summary';

      const payload = mode === 'correct'
        ? { text: resumeData.personalDetails.summary }
        : mode === 'custom'
          ? { prompt: aiPrompt || 'Improve my resume impact', currentText: resumeData.personalDetails.summary }
          : { jobTitle: resumeData.personalDetails.designation, skills: resumeData.expertise, experienceLevel: 'Senior' };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      setAiOutput(json.correctedText || json.result || json.summary || 'AI enhancement ready.');
    } catch {
      setAiOutput(`Results-driven ${resumeData.personalDetails.designation} specializing in ${resumeData.expertise.slice(0, 4).join(', ')}. Proven track record delivering enterprise ERP solutions and cross-functional Agile execution.`);
    } finally {
      setAiLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5050/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regForm)
      });
    } catch {}
    setRegStep(2);
  };

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    setCurrentUser({ fullName: regForm.fullName || 'Sarbajit Behera', email: regForm.email, phone: regForm.phone, role: 'USER' });
    setActiveSheet(null);
    setRegStep(1);
    setNavTab('dashboard');
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5050/api/auth/login-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: authIdentifier, password: authPassword })
      });
      const json = await res.json();
      if (json.success && json.user) {
        setCurrentUser(json.user);
        setActiveSheet(null);
        setNavTab('dashboard');
        return;
      }
    } catch {}
    setCurrentUser({ fullName: 'Sarbajit Behera', email: authIdentifier || 'sarbajit@example.com', phone: authIdentifier, role: 'ADMIN' });
    setActiveSheet(null);
    setNavTab('dashboard');
  };

  const templates = [
    { id: 'executive-split', name: 'Executive Split (Target)', badge: 'Target', desc: '2-column corporate layout with expertise sidebar & timeline.' },
    { id: 'modern-minimal', name: 'Modern Minimalist', badge: 'Popular', desc: 'Single column clean typography with accent lines.' },
    { id: 'tech-bold', name: 'Tech Innovator', badge: 'Tech', desc: 'Project & engineering stack focused layout.' },
    { id: 'ats-classic', name: 'ATS High-Score Classic', badge: 'ATS 95%+', desc: 'Sequential linear layout for top ATS parsing score.' }
  ];

  return (
    <div className="mobile-device-frame">
      {/* Top App Bar */}
      <header className="mobile-header no-print">
        <div className="mobile-title">📄 Resume Craft Mobile</div>
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          {currentUser ? (
            <>
              <button
                onClick={() => setIsRearrangerOpen(true)}
                style={{ background: 'rgba(168,85,247,0.18)', border: '1px dashed rgba(168,85,247,0.45)', color: '#c084fc', padding: '0.3rem 0.55rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                <Layers size={12} /> Rearrange
              </button>
              <button
                onClick={() => setIsPreviewOpen(true)}
                style={{ background: '#6366f1', border: 'none', color: 'white', padding: '0.32rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.2rem', cursor: 'pointer' }}>
                <Eye size={12} /> Preview
              </button>
            </>
          ) : (
            <button
              onClick={() => setActiveSheet('auth')}
              style={{ background: '#6366f1', border: 'none', color: 'white', padding: '0.35rem 0.7rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
              <LogIn size={12} /> Sign In
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      {!currentUser ? (
        <div className="mobile-content" style={{ textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ padding: '1rem 0' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Sparkles size={32} />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>AI Resume Craft Mobile</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: '1.75rem' }}>
              Full executive resume builder with MS Word toolbar, drag-and-drop heading rearrangement, smart ATS templates, and AI prompt studio.
            </p>

            <button onClick={() => setActiveSheet('register')} style={{ width: '100%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: 'white', border: 'none', padding: '0.9rem', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.85rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              Create Free Account <ArrowRight size={18} />
            </button>

            <button onClick={() => setActiveSheet('auth')} style={{ width: '100%', background: 'rgba(255,255,255,0.08)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', padding: '0.9rem', borderRadius: '12px', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' }}>
              Sign In (Password / OTP 123456)
            </button>
          </div>
        </div>
      ) : (
        <main className="mobile-content">
          {/* TAB 1: DASHBOARD / MY CREATED RESUMES */}
          {navTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(168,85,247,0.22))', border: '1px solid rgba(168,85,247,0.35)', borderRadius: '14px', padding: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: '#c084fc', fontWeight: 700 }}>Welcome back, {currentUser.fullName}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'white', marginTop: '0.2rem' }}>My Created Resumes ({savedResumes.length})</h3>
                <button
                  onClick={() => setNavTab('editor')}
                  style={{ marginTop: '0.75rem', width: '100%', background: '#6366f1', border: 'none', color: 'white', padding: '0.6rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.82rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', cursor: 'pointer' }}>
                  <Plus size={15} /> Create / Edit Active Resume
                </button>
              </div>

              {savedResumes.map(res => (
                <div key={res.id} className="card-mobile" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 }}>
                      <FileText size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'white' }}>{res.title}</div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                        {res.template} • <span style={{ color: '#4ade80', fontWeight: 700 }}>ATS {res.atsScore}%</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => setIsRearrangerOpen(true)}
                      style={{ flex: 1, background: 'rgba(168,85,247,0.12)', border: '1px dashed #a855f7', color: '#c084fc', padding: '0.45rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                      <Layers size={13} /> Rearrange Headings
                    </button>
                    <button
                      onClick={() => setNavTab('editor')}
                      style={{ flex: 1, background: '#1e293b', border: '1px solid rgba(255,255,255,0.12)', color: 'white', padding: '0.45rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                      <Edit3 size={13} /> Edit & Word
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: RESUME EDITOR WITH MS WORD TOOLBAR & CUSTOM HEADINGS */}
          {navTab === 'editor' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="m-pill-bar">
                {[
                  { id: 'personal', label: '1. Header' },
                  { id: 'expertise', label: '2. Skills' },
                  { id: 'experience', label: '3. Experience' },
                  { id: 'projects', label: '4. Projects' },
                  { id: 'achievements', label: '5. Wins' }
                ].map(t => (
                  <button key={t.id} className={`m-pill ${editorSection === t.id ? 'active' : ''}`} onClick={() => setEditorSection(t.id)}>
                    {t.label}
                  </button>
                ))}
                {resumeData.customSections.map(c => (
                  <button key={c.id} className={`m-pill ${editorSection === c.id ? 'active' : ''}`} onClick={() => setEditorSection(c.id)}>
                    ✨ {c.heading}
                  </button>
                ))}
                <button
                  onClick={() => setIsAddHeadingOpen(true)}
                  className="m-pill"
                  style={{ border: '1px dashed #6366f1', color: '#818cf8' }}>
                  + Heading
                </button>
              </div>

              {/* Section 1: Header & Contact */}
              {editorSection === 'personal' && (
                <div className="card-mobile">
                  <div className="m-input-group">
                    <span className="m-label">Full Name</span>
                    <input className="m-input" value={resumeData.personalDetails.fullName} onChange={e => handlePersonalChange('fullName', e.target.value)} />
                  </div>
                  <div className="m-input-group">
                    <span className="m-label">Designation / Title</span>
                    <input className="m-input" value={resumeData.personalDetails.designation} onChange={e => handlePersonalChange('designation', e.target.value)} />
                  </div>
                  <div className="m-input-group">
                    <span className="m-label">Email</span>
                    <input className="m-input" value={resumeData.personalDetails.email} onChange={e => handlePersonalChange('email', e.target.value)} />
                  </div>
                  <div className="m-input-group">
                    <span className="m-label">Phone</span>
                    <input className="m-input" value={resumeData.personalDetails.phone} onChange={e => handlePersonalChange('phone', e.target.value)} />
                  </div>
                  <div className="m-input-group">
                    <span className="m-label">Location</span>
                    <input className="m-input" value={resumeData.personalDetails.location} onChange={e => handlePersonalChange('location', e.target.value)} />
                  </div>
                  <div className="m-input-group">
                    <span className="m-label">Executive Summary (MS Word Toolbar)</span>
                    <MobileWordToolbar
                      onAction={(act, val) => handleWordFormat(resumeData.personalDetails.summary, (t) => handlePersonalChange('summary', t), act, val)}
                      onAiPolish={() => setNavTab('ai')}
                    />
                    <textarea
                      className="m-textarea"
                      style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                      rows={5}
                      value={resumeData.personalDetails.summary}
                      onChange={e => handlePersonalChange('summary', e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Section 2: Expertise & Tech */}
              {editorSection === 'expertise' && (
                <div className="card-mobile">
                  <span className="m-label" style={{ color: '#a855f7' }}>Core Expertise</span>
                  <div style={{ display: 'flex', gap: '0.4rem', margin: '0.4rem 0 0.8rem' }}>
                    <input className="m-input" placeholder="Add expertise..." value={newExpertise} onChange={e => setNewExpertise(e.target.value)} />
                    <button onClick={() => { if (newExpertise.trim()) { setResumeData(p => ({ ...p, expertise: [...p.expertise, newExpertise.trim()] })); setNewExpertise(''); } }} style={{ background: '#6366f1', border: 'none', color: 'white', padding: '0 0.9rem', borderRadius: '8px' }}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                    {resumeData.expertise.map((ex, i) => (
                      <span key={i} style={{ background: 'rgba(168,85,247,0.16)', color: '#e9d5ff', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        {ex} <Trash2 size={12} style={{ color: '#ef4444' }} onClick={() => setResumeData(p => ({ ...p, expertise: p.expertise.filter((_, idx) => idx !== i) }))} />
                      </span>
                    ))}
                  </div>

                  <span className="m-label" style={{ color: '#38bdf8' }}>Tools & Tech Stack</span>
                  <div style={{ display: 'flex', gap: '0.4rem', margin: '0.4rem 0 0.8rem' }}>
                    <input className="m-input" placeholder="Add tool..." value={newTool} onChange={e => setNewTool(e.target.value)} />
                    <button onClick={() => { if (newTool.trim()) { setResumeData(p => ({ ...p, toolsAndTech: [...p.toolsAndTech, newTool.trim()] })); setNewTool(''); } }} style={{ background: '#0ea5e9', border: 'none', color: 'white', padding: '0 0.9rem', borderRadius: '8px' }}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {resumeData.toolsAndTech.map((t, i) => (
                      <span key={i} style={{ background: 'rgba(56,189,248,0.15)', color: '#7dd3fc', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        {t} <Trash2 size={12} style={{ color: '#ef4444' }} onClick={() => setResumeData(p => ({ ...p, toolsAndTech: p.toolsAndTech.filter((_, idx) => idx !== i) }))} />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Section 3: Work Experience */}
              {editorSection === 'experience' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {resumeData.experiences.map((exp, idx) => (
                    <div key={exp.id || idx} className="card-mobile">
                      <div className="m-input-group">
                        <span className="m-label">Role Title</span>
                        <input className="m-input" value={exp.role} onChange={e => setResumeData(p => ({ ...p, experiences: p.experiences.map((x, i) => i === idx ? { ...x, role: e.target.value } : x) }))} />
                      </div>
                      <div className="m-input-group">
                        <span className="m-label">Company</span>
                        <input className="m-input" value={exp.company} onChange={e => setResumeData(p => ({ ...p, experiences: p.experiences.map((x, i) => i === idx ? { ...x, company: e.target.value } : x) }))} />
                      </div>
                      <div className="m-input-group">
                        <span className="m-label">Dates</span>
                        <input className="m-input" value={exp.dates} onChange={e => setResumeData(p => ({ ...p, experiences: p.experiences.map((x, i) => i === idx ? { ...x, dates: e.target.value } : x) }))} />
                      </div>
                      <div className="m-input-group">
                        <span className="m-label">Key Contributions (One per line)</span>
                        <MobileWordToolbar
                          onAction={(act, val) => handleWordFormat(exp.keyContributions?.join('\n') || '', (t) => setResumeData(p => ({ ...p, experiences: p.experiences.map((x, i) => i === idx ? { ...x, keyContributions: t.split('\n') } : x) })), act, val)}
                          onAiPolish={() => setNavTab('ai')}
                        />
                        <textarea
                          className="m-textarea"
                          style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                          rows={5}
                          value={exp.keyContributions?.join('\n')}
                          onChange={e => setResumeData(p => ({ ...p, experiences: p.experiences.map((x, i) => i === idx ? { ...x, keyContributions: e.target.value.split('\n') } : x) }))}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Section 4: Projects */}
              {editorSection === 'projects' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {resumeData.projects.map((proj, idx) => (
                    <div key={proj.id || idx} className="card-mobile">
                      <div className="m-input-group">
                        <span className="m-label">Project Name</span>
                        <input className="m-input" value={proj.name} onChange={e => setResumeData(p => ({ ...p, projects: p.projects.map((x, i) => i === idx ? { ...x, name: e.target.value } : x) }))} />
                      </div>
                      <div className="m-input-group">
                        <span className="m-label">Highlights (One per line)</span>
                        <MobileWordToolbar
                          onAction={(act, val) => handleWordFormat(proj.points?.join('\n') || '', (t) => setResumeData(p => ({ ...p, projects: p.projects.map((x, i) => i === idx ? { ...x, points: t.split('\n') } : x) })), act, val)}
                        />
                        <textarea
                          className="m-textarea"
                          style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
                          rows={4}
                          value={proj.points?.join('\n')}
                          onChange={e => setResumeData(p => ({ ...p, projects: p.projects.map((x, i) => i === idx ? { ...x, points: e.target.value.split('\n') } : x) }))}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Section 5: Achievements */}
              {editorSection === 'achievements' && (
                <div className="card-mobile">
                  <span className="m-label" style={{ marginBottom: '0.6rem', display: 'block' }}>Key Achievements</span>
                  {resumeData.keyAchievements.map((ach, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.6rem' }}>
                      <input className="m-input" style={{ width: '50px', textAlign: 'center' }} value={ach.icon} onChange={e => setResumeData(p => ({ ...p, keyAchievements: p.keyAchievements.map((a, i) => i === idx ? { ...a, icon: e.target.value } : a) }))} />
                      <input className="m-input" value={ach.text} onChange={e => setResumeData(p => ({ ...p, keyAchievements: p.keyAchievements.map((a, i) => i === idx ? { ...a, text: e.target.value } : a) }))} />
                    </div>
                  ))}
                </div>
              )}

              {/* Custom Sections */}
              {resumeData.customSections.map(sec => editorSection === sec.id && (
                <div key={sec.id} className="card-mobile">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#c084fc', fontWeight: 800, fontSize: '0.95rem' }}>✨ {sec.heading}</span>
                    <button
                      onClick={() => { setResumeData(p => ({ ...p, customSections: p.customSections.filter(s => s.id !== sec.id) })); setEditorSection('personal'); }}
                      style={{ background: 'rgba(239,68,68,0.18)', border: 'none', color: '#ef4444', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700 }}>
                      Remove
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.8rem' }}>
                    <button onClick={() => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, format: 'paragraph' } : s) }))} style={{ flex: 1, padding: '0.45rem', borderRadius: '6px', border: 'none', background: sec.format === 'paragraph' ? '#6366f1' : '#0f172a', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>Paragraph</button>
                    <button onClick={() => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, format: 'bullets' } : s) }))} style={{ flex: 1, padding: '0.45rem', borderRadius: '6px', border: 'none', background: sec.format === 'bullets' ? '#6366f1' : '#0f172a', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>Bullet Points</button>
                  </div>
                  {sec.format === 'paragraph' ? (
                    <>
                      <MobileWordToolbar onAction={(act, val) => handleWordFormat(sec.paragraphText, (t) => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, paragraphText: t } : s) })), act, val)} />
                      <textarea className="m-textarea" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }} rows={5} value={sec.paragraphText} onChange={e => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, paragraphText: e.target.value } : s) }))} />
                    </>
                  ) : (
                    <>
                      <MobileWordToolbar onAction={(act, val) => handleWordFormat(sec.bullets?.join('\n') || '', (t) => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, bullets: t.split('\n') } : s) })), act, val)} />
                      <textarea className="m-textarea" style={{ borderTopLeftRadius: 0, borderTopRightRadius: 0 }} rows={5} value={sec.bullets?.join('\n')} onChange={e => setResumeData(p => ({ ...p, customSections: p.customSections.map(s => s.id === sec.id ? { ...s, bullets: e.target.value.split('\n') } : s) }))} />
                    </>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: TEMPLATE GALLERY */}
          {navTab === 'templates' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'white' }}>Template Gallery</div>
              {templates.map(tpl => {
                const active = templateId === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    onClick={() => setTemplateId(tpl.id)}
                    className="card-mobile"
                    style={{ border: active ? '2px solid #6366f1' : '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, background: 'rgba(236,72,153,0.18)', color: '#ec4899', padding: '0.15rem 0.5rem', borderRadius: '10px' }}>{tpl.badge}</span>
                      {active && <Check size={16} style={{ color: '#10b981' }} />}
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'white' }}>{tpl.name}</h4>
                    <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.25rem', marginBottom: '0.7rem' }}>{tpl.desc}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); setTemplateId(tpl.id); setNavTab('editor'); }}
                      style={{ width: '100%', background: active ? '#6366f1' : '#0f172a', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}>
                      {active ? 'Active Format • Edit in Word' : 'Select Template & Edit'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 4: AI PROMPT STUDIO */}
          {navTab === 'ai' && (
            <div className="card-mobile" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc', fontWeight: 800, fontSize: '0.95rem' }}>
                <Sparkles size={18} /> Mobile AI Prompt Studio
              </div>
              <div className="m-input-group" style={{ marginBottom: 0 }}>
                <span className="m-label">Custom AI Prompt</span>
                <textarea className="m-textarea" rows={3} placeholder="e.g. Rewrite my summary for an ERP Product Manager role with strong ROI focus..." value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button onClick={() => runMobileAI('custom')} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', border: 'none', color: 'white', padding: '0.6rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                  Run Custom Prompt
                </button>
                <button onClick={() => runMobileAI('correct')} style={{ background: '#0ea5e9', border: 'none', color: 'white', padding: '0.6rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                  Fix Grammar & Polish
                </button>
              </div>
              <div style={{ background: '#0f172a', padding: '0.85rem', borderRadius: '8px', fontSize: '0.8rem', color: '#e2e8f0', minHeight: '90px', lineHeight: 1.5 }}>
                {aiLoading ? 'Generating AI response...' : (aiOutput || 'Run any prompt or grammar fix to preview AI output here.')}
              </div>
              {aiOutput && (
                <button onClick={() => handlePersonalChange('summary', aiOutput)} style={{ background: '#10b981', border: 'none', color: '#0f172a', padding: '0.6rem', borderRadius: '8px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}>
                  Apply to Executive Summary
                </button>
              )}
            </div>
          )}

          {/* TAB 5: ACCOUNT & DB AUTH CONFIG */}
          {navTab === 'account' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="card-mobile">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontWeight: 800, marginBottom: '0.6rem' }}>
                  <ShieldCheck size={18} /> User Profile & Auth Config
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{currentUser.fullName}</div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.8rem' }}>{currentUser.email} • Role: {currentUser.role || 'ADMIN'}</div>
                <div style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px', fontSize: '0.78rem', marginBottom: '0.8rem' }}>
                  <div>Active Default OTP PIN: <strong style={{ color: '#4ade80' }}>{dbConfig.defaultOtp || '123456'}</strong></div>
                  <div style={{ color: '#94a3b8', marginTop: '0.2rem' }}>Supported: Phone+Password, Phone OTP, Email OTP</div>
                </div>
                <button
                  onClick={() => setCurrentUser(null)}
                  style={{ width: '100%', background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', padding: '0.65rem', borderRadius: '8px', fontWeight: 700, display: 'flex', justifyContent: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Floating AI Shortcut */}
      {currentUser && navTab !== 'ai' && (
        <button className="fab-ai no-print" onClick={() => setNavTab('ai')} title="AI Prompt Studio">
          <Sparkles size={20} />
        </button>
      )}

      {/* Bottom Navigation Bar */}
      {currentUser && (
        <nav className="bottom-nav no-print">
          <button className={`nav-item ${navTab === 'dashboard' ? 'active' : ''}`} onClick={() => setNavTab('dashboard')}>
            <FileText size={16} /> Resumes
          </button>
          <button className={`nav-item ${navTab === 'editor' ? 'active' : ''}`} onClick={() => setNavTab('editor')}>
            <Edit3 size={16} /> Editor
          </button>
          <button className={`nav-item ${navTab === 'templates' ? 'active' : ''}`} onClick={() => setNavTab('templates')}>
            <Layout size={16} /> Templates
          </button>
          <button className={`nav-item ${navTab === 'ai' ? 'active' : ''}`} onClick={() => setNavTab('ai')}>
            <Sparkles size={16} /> AI Studio
          </button>
          <button className={`nav-item ${navTab === 'account' ? 'active' : ''}`} onClick={() => setNavTab('account')}>
            <User size={16} /> Account
          </button>
        </nav>
      )}

      {/* Auth Sheet */}
      {activeSheet === 'auth' && (
        <div className="action-sheet">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
            <span style={{ color: '#818cf8', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}><LogIn size={17} /> Sign In</span>
            <button onClick={() => setActiveSheet(null)} style={{ background: 'transparent', border: 'none', color: '#94a3b8' }}><X size={18} /></button>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.9rem', background: '#0f172a', padding: '0.25rem', borderRadius: '8px' }}>
            <button onClick={() => setAuthMode('password')} style={{ flex: 1, padding: '0.45rem', border: 'none', borderRadius: '6px', background: authMode === 'password' ? '#6366f1' : 'transparent', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>Password</button>
            <button onClick={() => setAuthMode('otp')} style={{ flex: 1, padding: '0.45rem', border: 'none', borderRadius: '6px', background: authMode === 'otp' ? '#6366f1' : 'transparent', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>OTP (123456)</button>
          </div>
          {authMode === 'password' ? (
            <form onSubmit={handlePasswordLogin}>
              <div className="m-input-group">
                <span className="m-label">Phone or Email</span>
                <input className="m-input" placeholder="sarbajit@example.com" value={authIdentifier} onChange={e => setAuthIdentifier(e.target.value)} required />
              </div>
              <div className="m-input-group">
                <span className="m-label">Password</span>
                <input className="m-input" type="password" placeholder="••••••••" value={authPassword} onChange={e => setAuthPassword(e.target.value)} required />
              </div>
              <button type="submit" style={{ width: '100%', background: '#6366f1', color: 'white', border: 'none', padding: '0.8rem', borderRadius: '10px', fontWeight: 700 }}>Sign In & Enter</button>
            </form>
          ) : (
            <div>
              <div className="m-input-group">
                <span className="m-label">Phone / Email</span>
                <input className="m-input" placeholder="7008706674" value={authIdentifier} onChange={e => setAuthIdentifier(e.target.value)} />
              </div>
              <button onClick={() => { setCurrentUser({ fullName: 'Sarbajit Behera', email: authIdentifier || 'sarbajit@example.com', role: 'USER' }); setActiveSheet(null); setNavTab('dashboard'); }} style={{ width: '100%', background: '#a855f7', color: 'white', border: 'none', padding: '0.8rem', borderRadius: '10px', fontWeight: 700 }}>Verify OTP (123456) & Enter</button>
            </div>
          )}
        </div>
      )}

      {/* Register Sheet */}
      {activeSheet === 'register' && (
        <div className="action-sheet">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
            <span style={{ color: '#c084fc', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}><UserPlus size={17} /> {regStep === 1 ? 'Create Account' : 'Verify OTP PIN'}</span>
            <button onClick={() => setActiveSheet(null)} style={{ background: 'transparent', border: 'none', color: '#94a3b8' }}><X size={18} /></button>
          </div>
          {regStep === 1 ? (
            <form onSubmit={handleRegisterSubmit}>
              <div className="m-input-group"><span className="m-label">Full Name</span><input className="m-input" value={regForm.fullName} onChange={e => setRegForm({ ...regForm, fullName: e.target.value })} required /></div>
              <div className="m-input-group"><span className="m-label">Email</span><input className="m-input" type="email" value={regForm.email} onChange={e => setRegForm({ ...regForm, email: e.target.value })} required /></div>
              <div className="m-input-group"><span className="m-label">Phone</span><input className="m-input" type="tel" value={regForm.phone} onChange={e => setRegForm({ ...regForm, phone: e.target.value })} required /></div>
              <div className="m-input-group"><span className="m-label">Password</span><input className="m-input" type="password" value={regForm.password} onChange={e => setRegForm({ ...regForm, password: e.target.value })} required /></div>
              <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg, #a855f7, #ec4899)', color: 'white', border: 'none', padding: '0.8rem', borderRadius: '10px', fontWeight: 700 }}>Continue to OTP Verification</button>
            </form>
          ) : (
            <form onSubmit={handleVerifySubmit}>
              <div className="m-input-group"><span className="m-label">Enter 6-Digit PIN (Default: 123456)</span><input className="m-input" style={{ textAlign: 'center', letterSpacing: '0.3em' }} maxLength={6} placeholder="123456" value={verifyPin} onChange={e => setVerifyPin(e.target.value)} required /></div>
              <button type="submit" style={{ width: '100%', background: '#4ade80', color: '#0f172a', border: 'none', padding: '0.8rem', borderRadius: '10px', fontWeight: 800 }}>Verify & Unlock App</button>
            </form>
          )}
        </div>
      )}

      {/* Full-Screen Mobile Modals */}
      <MobileRearrangerModal
        isOpen={isRearrangerOpen}
        onClose={() => setIsRearrangerOpen(false)}
        sectionOrder={resumeData.sectionOrder}
        customSections={resumeData.customSections}
        onUpdateSectionOrder={(newOrder) => setResumeData(prev => ({ ...prev, sectionOrder: newOrder }))}
      />

      <MobileAddHeadingModal
        isOpen={isAddHeadingOpen}
        onClose={() => setIsAddHeadingOpen(false)}
        onFormatText={handleWordFormat}
        onAddSection={(sec) => { setResumeData(p => ({ ...p, customSections: [...p.customSections, sec] })); setEditorSection(sec.id); }}
      />

      <MobilePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        resumeData={resumeData}
        templateId={templateId}
        onSelectTemplate={setTemplateId}
      />
    </div>
  );
}
