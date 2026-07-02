const safe = (val) => val || ''

// ─── Shared helpers ────────────────────────────────────────────────────────────

const buildContactParts = (p) =>
  [p.email, p.phone, p.location, p.linkedin, p.github, p.portfolio].filter(Boolean)

const buildSkills = (skills = {}) => ({
  all: [...(skills.technical || []), ...(skills.tools || [])],
  soft: skills.soft || [],
  languages: skills.languages || [],
})

// ─── Classic Template ──────────────────────────────────────────────────────────

export const renderClassicTemplate = (resume) => {
  const p = resume.personal || {}
  const contact = buildContactParts(p)
  const { all: allSkills, soft: softSkills, languages } = buildSkills(resume.skills)

  const expHTML = (resume.experience || []).map(e => `
    <div class="item">
      <div class="item-header">
        <div><span class="item-title">${safe(e.role)}</span><span class="item-subtitle"> · ${safe(e.company)}</span></div>
        <span class="date">${safe(e.startDate)} – ${e.current ? 'Present' : safe(e.endDate)}</span>
      </div>
      ${e.description ? `<p class="desc">${safe(e.description)}</p>` : ''}
    </div>`).join('')

  const eduHTML = (resume.education || []).map(e => `
    <div class="item">
      <div class="item-header">
        <div><span class="item-title">${safe(e.degree)} in ${safe(e.field)}</span><span class="item-subtitle"> · ${safe(e.institution)}</span></div>
        <span class="date">${safe(e.endYear)}${e.grade ? ` · ${e.grade}` : ''}</span>
      </div>
    </div>`).join('')

  const projHTML = (resume.projects || []).map(proj => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(proj.name)}</span>
        <div class="proj-links">
          ${proj.liveUrl ? `<a href="${proj.liveUrl}">Live ↗</a>` : ''}
          ${proj.githubUrl ? `<a href="${proj.githubUrl}">GitHub ↗</a>` : ''}
        </div>
      </div>
      ${proj.description ? `<p class="desc">${safe(proj.description)}</p>` : ''}
      ${proj.techStack?.length ? `<div class="tags">${proj.techStack.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
    </div>`).join('')

  const certHTML = (resume.certifications || []).map(c => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(c.name)}</span>
        <span class="date">${safe(c.date)}</span>
      </div>
      <span class="item-subtitle">${safe(c.issuer)}</span>
    </div>`).join('')

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Segoe UI',Arial,sans-serif;font-size:12px;color:#1a1a2e;line-height:1.5}
    .header{background:linear-gradient(135deg,#1e3a5f,#2563eb);color:white;padding:28px 30px}
    .name{font-size:28px;font-weight:700;letter-spacing:.5px}
    .contact{margin-top:8px;font-size:11px;opacity:.9;display:flex;flex-wrap:wrap;gap:12px}
    .body{padding:20px 30px}
    .summary{background:#f0f7ff;border-left:3px solid #2563eb;padding:10px 14px;margin-bottom:18px;border-radius:0 6px 6px 0;font-size:11.5px;color:#334155}
    .section{margin-bottom:18px}
    .section-title{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#2563eb;border-bottom:1.5px solid #bfdbfe;padding-bottom:4px;margin-bottom:10px}
    .item{margin-bottom:10px}
    .item-header{display:flex;justify-content:space-between;align-items:flex-start}
    .item-title{font-weight:600;font-size:12.5px}
    .item-subtitle{color:#2563eb;font-size:11px}
    .date{color:#64748b;font-size:10.5px;white-space:nowrap}
    .desc{color:#475569;font-size:11px;margin-top:4px}
    .tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
    .tag{background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;padding:2px 8px;border-radius:4px;font-size:10px}
    .skills-section{display:flex;flex-wrap:wrap;gap:5px}
    .proj-links{display:flex;gap:8px}
    .proj-links a{color:#2563eb;font-size:10px;text-decoration:none}
  </style></head><body>
    <div class="header">
      <div class="name">${safe(p.fullName) || 'Your Name'}</div>
      <div class="contact">${contact.map(c => `<span>${c}</span>`).join('')}</div>
    </div>
    <div class="body">
      ${p.summary ? `<div class="summary">${p.summary}</div>` : ''}
      ${expHTML ? `<div class="section"><div class="section-title">Experience</div>${expHTML}</div>` : ''}
      ${projHTML ? `<div class="section"><div class="section-title">Projects</div>${projHTML}</div>` : ''}
      ${allSkills.length ? `<div class="section"><div class="section-title">Technical Skills</div><div class="skills-section">${allSkills.map(s => `<span class="tag">${s}</span>`).join('')}</div></div>` : ''}
      ${eduHTML ? `<div class="section"><div class="section-title">Education</div>${eduHTML}</div>` : ''}
      ${certHTML ? `<div class="section"><div class="section-title">Certifications</div>${certHTML}</div>` : ''}
      ${softSkills.length ? `<div class="section"><div class="section-title">Soft Skills</div><div class="skills-section">${softSkills.map(s => `<span class="tag">${s}</span>`).join('')}</div></div>` : ''}
      ${languages.length ? `<div class="section"><div class="section-title">Languages</div><div class="skills-section">${languages.map(s => `<span class="tag">${s}</span>`).join('')}</div></div>` : ''}
    </div>
  </body></html>`
}

// ─── Modern Template (two-column dark sidebar) ─────────────────────────────────

export const renderModernTemplate = (resume) => {
  const p = resume.personal || {}
  const contact = [p.email, p.phone, p.location].filter(Boolean)
  const links = [p.linkedin, p.github, p.portfolio].filter(Boolean)
  const { all: allSkills, soft: softSkills, languages } = buildSkills(resume.skills)

  const expHTML = (resume.experience || []).map(e => `
    <div class="item">
      <div class="item-header">
        <div><div class="item-title">${safe(e.role)}</div><div class="item-company">${safe(e.company)}</div></div>
        <span class="date-badge">${safe(e.startDate)} – ${e.current ? 'Present' : safe(e.endDate)}</span>
      </div>
      ${e.description ? `<p class="desc">${safe(e.description)}</p>` : ''}
    </div>`).join('')

  const projHTML = (resume.projects || []).map(proj => `
    <div class="item">
      <div class="item-header">
        <div class="item-title">${safe(proj.name)}</div>
        <div class="proj-links">
          ${proj.liveUrl ? `<a href="${proj.liveUrl}">Live ↗</a>` : ''}
          ${proj.githubUrl ? `<a href="${proj.githubUrl}">GitHub ↗</a>` : ''}
        </div>
      </div>
      ${proj.description ? `<p class="desc">${safe(proj.description)}</p>` : ''}
      ${proj.techStack?.length ? `<div class="tags">${proj.techStack.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
    </div>`).join('')

  const eduHTML = (resume.education || []).map(e => `
    <div class="item">
      <div class="item-title">${safe(e.degree)} in ${safe(e.field)}</div>
      <div class="item-company">${safe(e.institution)}</div>
      <div class="date">${safe(e.endYear)}${e.grade ? ` · ${e.grade}` : ''}</div>
    </div>`).join('')

  const certHTML = (resume.certifications || []).map(c => `
    <div class="item">
      <div class="item-title">${safe(c.name)}</div>
      <div class="date">${safe(c.issuer)} · ${safe(c.date)}</div>
    </div>`).join('')

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Segoe UI',Arial,sans-serif;font-size:11px;color:#1e293b;line-height:1.5;display:flex;min-height:100vh}
    .sidebar{width:32%;background:#1e293b;color:white;padding:24px 18px;flex-shrink:0}
    .main{flex:1;padding:24px 22px}
    .s-name{font-size:18px;font-weight:700;color:white;line-height:1.3;margin-bottom:4px}
    .s-role{font-size:10px;color:#94a3b8;margin-bottom:18px}
    .s-section-title{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#60a5fa;margin-bottom:8px;margin-top:16px}
    .s-contact-item{font-size:10px;color:#cbd5e1;margin-bottom:3px;word-break:break-all}
    .s-link{color:#93c5fd;font-size:10px;margin-bottom:3px;word-break:break-all}
    .skill-pill{display:inline-block;background:#334155;color:#e2e8f0;padding:2px 8px;border-radius:4px;font-size:9px;margin:2px 2px 2px 0}
    .soft-item{font-size:10px;color:#cbd5e1;margin-bottom:2px}
    .cert-side{margin-bottom:8px}
    .cert-name{font-size:10px;color:white;font-weight:600}
    .cert-meta{font-size:9px;color:#94a3b8}
    .m-section-title{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#1e293b;border-bottom:2px solid #e2e8f0;padding-bottom:4px;margin-bottom:10px;margin-top:16px}
    .m-section-title:first-child{margin-top:0}
    .item{margin-bottom:12px}
    .item-header{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
    .item-title{font-weight:600;font-size:12px;color:#0f172a}
    .item-company{color:#3b82f6;font-size:10px;margin-top:1px}
    .date{color:#94a3b8;font-size:9.5px}
    .date-badge{background:#f1f5f9;color:#64748b;padding:2px 8px;border-radius:4px;font-size:9px;white-space:nowrap}
    .desc{color:#475569;font-size:10.5px;margin-top:4px;line-height:1.5}
    .tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}
    .tag{background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;padding:1px 6px;border-radius:3px;font-size:9px}
    .proj-links{display:flex;gap:6px;flex-shrink:0}
    .proj-links a{color:#3b82f6;font-size:9px;text-decoration:none}
    .summary{font-size:11px;color:#475569;line-height:1.6;margin-bottom:4px}
  </style></head><body>
    <div class="sidebar">
      <div class="s-name">${safe(p.fullName) || 'Your Name'}</div>
      ${resume.experience?.[0]?.role ? `<div class="s-role">${resume.experience[0].role}</div>` : ''}
      ${contact.length ? `<div class="s-section-title">Contact</div>${contact.map(c => `<div class="s-contact-item">${c}</div>`).join('')}` : ''}
      ${links.length ? `<div class="s-section-title">Links</div>${links.map(l => `<div class="s-link">${l}</div>`).join('')}` : ''}
      ${allSkills.length ? `<div class="s-section-title">Skills</div><div>${allSkills.map(s => `<span class="skill-pill">${s}</span>`).join('')}</div>` : ''}
      ${softSkills.length ? `<div class="s-section-title">Soft Skills</div>${softSkills.map(s => `<div class="soft-item">· ${s}</div>`).join('')}` : ''}
      ${languages.length ? `<div class="s-section-title">Languages</div>${languages.map(l => `<div class="soft-item">${l}</div>`).join('')}` : ''}
      ${resume.certifications?.length ? `<div class="s-section-title">Certifications</div>${(resume.certifications || []).map(c => `<div class="cert-side"><div class="cert-name">${safe(c.name)}</div><div class="cert-meta">${safe(c.issuer)} · ${safe(c.date)}</div></div>`).join('')}` : ''}
    </div>
    <div class="main">
      ${p.summary ? `<div class="m-section-title">Profile</div><div class="summary">${p.summary}</div>` : ''}
      ${expHTML ? `<div class="m-section-title">Experience</div>${expHTML}` : ''}
      ${projHTML ? `<div class="m-section-title">Projects</div>${projHTML}` : ''}
      ${eduHTML ? `<div class="m-section-title">Education</div>${eduHTML}` : ''}
    </div>
  </body></html>`
}

// ─── Minimal Template (single column, clean typography) ────────────────────────

export const renderMinimalTemplate = (resume) => {
  const p = resume.personal || {}
  const contact = buildContactParts(p)
  const { all: allSkills, soft: softSkills, languages } = buildSkills(resume.skills)

  const expHTML = (resume.experience || []).map(e => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(e.role)}</span>
        <span class="date">${safe(e.startDate)} – ${e.current ? 'Present' : safe(e.endDate)}</span>
      </div>
      <div class="company">${safe(e.company)}</div>
      ${e.description ? `<p class="desc">${safe(e.description)}</p>` : ''}
    </div>`).join('')

  const eduHTML = (resume.education || []).map(e => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(e.degree)} in ${safe(e.field)}</span>
        <span class="date">${safe(e.endYear)}</span>
      </div>
      <div class="company">${safe(e.institution)}${e.grade ? ` · ${e.grade}` : ''}</div>
    </div>`).join('')

  const projHTML = (resume.projects || []).map(proj => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(proj.name)}</span>
        <span class="links">${proj.liveUrl ? `<a href="${proj.liveUrl}">Live ↗</a>` : ''} ${proj.githubUrl ? `<a href="${proj.githubUrl}">GitHub ↗</a>` : ''}</span>
      </div>
      ${proj.description ? `<p class="desc">${safe(proj.description)}</p>` : ''}
      ${proj.techStack?.length ? `<p class="tech">${proj.techStack.join(' · ')}</p>` : ''}
    </div>`).join('')

  const certHTML = (resume.certifications || []).map(c => `
    <div class="item">
      <div class="item-header">
        <span class="item-title">${safe(c.name)}</span>
        <span class="date">${safe(c.date)}</span>
      </div>
      <div class="company">${safe(c.issuer)}</div>
    </div>`).join('')

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:'Georgia',serif;font-size:11.5px;color:#374151;line-height:1.6;padding:32px 36px}
    .name{font-size:30px;font-weight:400;color:#111827;letter-spacing:-0.5px;margin-bottom:6px}
    .contact{display:flex;flex-wrap:wrap;gap:12px;font-size:10px;color:#9ca3af;border-bottom:1px solid #e5e7eb;padding-bottom:14px;margin-bottom:16px}
    .section-title{font-size:9.5px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:#9ca3af;margin-bottom:10px;margin-top:18px}
    .item{margin-bottom:12px}
    .item-header{display:flex;justify-content:space-between;align-items:baseline}
    .item-title{font-weight:600;font-size:12px;color:#111827}
    .company{color:#9ca3af;font-size:10.5px;margin-top:1px}
    .date{color:#9ca3af;font-size:10px}
    .desc{color:#4b5563;font-size:11px;margin-top:4px;line-height:1.5}
    .tech{color:#9ca3af;font-size:10px;margin-top:3px;font-style:italic}
    .skills-line{color:#374151;font-size:11px;line-height:1.8}
    .links{display:flex;gap:8px}
    .links a{color:#6b7280;font-size:10px;text-decoration:none}
    .summary{color:#4b5563;font-size:11.5px;line-height:1.7;font-style:italic}
  </style></head><body>
    <div class="name">${safe(p.fullName) || 'Your Name'}</div>
    <div class="contact">${contact.map(c => `<span>${c}</span>`).join('')}</div>
    ${p.summary ? `<div class="summary">${p.summary}</div>` : ''}
    ${expHTML ? `<div class="section-title">Experience</div>${expHTML}` : ''}
    ${eduHTML ? `<div class="section-title">Education</div>${eduHTML}` : ''}
    ${projHTML ? `<div class="section-title">Projects</div>${projHTML}` : ''}
    ${allSkills.length ? `<div class="section-title">Skills</div><div class="skills-line">${allSkills.join(' · ')}</div>` : ''}
    ${softSkills.length ? `<div class="section-title">Soft Skills</div><div class="skills-line">${softSkills.join(' · ')}</div>` : ''}
    ${languages.length ? `<div class="section-title">Languages</div><div class="skills-line">${languages.join(' · ')}</div>` : ''}
    ${certHTML ? `<div class="section-title">Certifications</div>${certHTML}` : ''}
  </body></html>`
}

// ─── Router ────────────────────────────────────────────────────────────────────

export const renderTemplate = (resume) => {
  switch (resume.template) {
    case 'modern':  return renderModernTemplate(resume)
    case 'minimal': return renderMinimalTemplate(resume)
    default:        return renderClassicTemplate(resume)
  }
}
