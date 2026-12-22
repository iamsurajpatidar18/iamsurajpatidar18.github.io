import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Briefcase,
  GraduationCap,
  FolderGit2,
  ExternalLink,
  Terminal,
  Code2,
  Database,
  Cloud,
  Wrench,
  Brain,
  Layers
} from 'lucide-react';

const Resume = () => {
  const experience = [
    {
      title: "Software Engineer",
      company: "PySquad Informatics LLP",
      period: "July 2022 - July 2026",
      desc: "Engineered production backend systems and API architectures in Python across multi-tenant SaaS platforms, business integrations, and AI-enabled applications.",
      highlights: [
        "Built and maintained scalable REST APIs and backend services using Python, Django, Django REST Framework, FastAPI, and Flask.",
        "Modeled relational data and managed asynchronous background task pipelines with PostgreSQL, MySQL, Redis, and Celery.",
        "Implemented payment and enterprise system integrations including Stripe billing workflows and Odoo/SAP data synchronization.",
        "Supported containerized cloud deployments with Docker and integrated AI applications powered by LLMs and RAG pipelines."
      ]
    }
  ];

  const education = [
    {
      title: "Master of Computer Applications (MCA)",
      institution: "[Institution Name Pending]",
      period: "Completed April 2022",
      desc: "Specialization in Computer Engineering."
    },
    {
      title: "Bachelor’s Degree in Computer Science",
      institution: "GGTU",
      period: "2017 - 2020",
      desc: "Completed undergraduate coursework in computer science fundamentals, object-oriented programming, data structures, algorithms, and relational database concepts."
    }
  ];

  const selectedProjects = [
    {
      name: "MyPrimePG",
      summary: "Cloud-based PG and co-living management SaaS platform for room occupancy, tenant records, rent payments, and complaint tracking.",
      url: "https://myprimepg.com"
    },
    {
      name: "MarinaPy",
      summary: "Cloud marina management and berth booking platform built with Python, Django, DRF, and PostgreSQL for slip reservations, roles, and admin workflows.",
      url: "https://marinapy.com"
    },
    {
      name: "Upstrm",
      summary: "Digital asset commerce platform with Python and Flask backend services, Stripe payment gateway integration, and server-side optimizations.",
      url: "https://upstrm.io"
    },
    {
      name: "Feltiv",
      summary: "Media localization and governance platform built with Python, Django, and DRF supporting translation, dubbing, subtitling, and voice automation.",
      url: "https://www.feltiv.com"
    },
    {
      name: "NoorAlNirabs",
      summary: "Bilingual (Arabic & English) real-time AI voice sales agent and text copilot using Python, FastAPI, Gemini Live, OpenAI Realtime, ElevenLabs, pgvector RAG, Redis, Celery, and SAP/Odoo tool calls."
    },
    {
      name: "Sharelyze",
      summary: "File sharing and engagement analytics platform built with Python, Django, DRF, and React for file uploads, sharing controls, and real-time view/download tracking."
    },
    {
      name: "Stratalyze Price Tracker",
      summary: "Stratalyze Price Tracker is a Python-based solution using Selenium and FastAPI to scrape, monitor, and store product prices from South African e-commerce websites. It provides price-tracking data through APIs for pricing analysis and insights.",
      tech: ["Python", "FastAPI", "Selenium", "Web Scraping", "REST APIs"]
    }
  ];

  const skillGroups = [
    {
      title: "Programming Languages & Backend Frameworks",
      icon: <Terminal size={18} />,
      skills: ["Python", "Django", "Django REST Framework", "FastAPI", "Flask", "REST APIs"]
    },
    {
      title: "Frontend Development",
      icon: <Code2 size={18} />,
      skills: ["React", "Next.js", "JavaScript", "HTML & CSS"]
    },
    {
      title: "Databases & Caching",
      icon: <Database size={18} />,
      skills: ["PostgreSQL", "pgvector", "MySQL", "Redis", "SQL"]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={18} />,
      skills: ["Docker", "AWS (EC2, Lambda)", "Nginx", "Gunicorn", "CI/CD", "Git"]
    },
    {
      title: "API Integrations & Tools",
      icon: <Wrench size={18} />,
      skills: ["Stripe", "Webhooks", "Celery", "Selenium", "API Security", "Unit Testing"]
    },
    {
      title: "AI & LLM Engineering",
      icon: <Brain size={18} />,
      skills: ["LLMs", "RAG", "LangChain", "OpenAI API", "OpenAI Realtime", "Gemini Live", "ElevenLabs"]
    },
    {
      title: "ERP Development",
      icon: <Layers size={18} />,
      skills: ["Odoo ERP", "Custom Odoo Modules", "SAP Integration", "Data Synchronization"]
    }
  ];

  return (
    <section className="resume-page">
      <Helmet>
        <title>Resume | Suraj Patidar | Software Engineer & Technical Consultant</title>
        <meta name="description" content="Professional resume of Suraj Patidar, Software Engineer specializing in Python (Django, FastAPI, Flask), SaaS backend architectures, PostgreSQL, Redis/Celery, Docker, AWS, and AI/LLM applications." />
        <link rel="canonical" href="https://iamsurajpatidar18.github.io/resume/" />
      </Helmet>

      <header className="page-header">
        <h1 className="page-title">Resume</h1>
        <div className="title-bar"></div>
      </header>

      <div className="resume-grid">
        <section className="resume-column" aria-labelledby="experience-heading">
          <div className="resume-section-header">
            <div className="icon-badge" aria-hidden="true"><Briefcase size={20} /></div>
            <h2 id="experience-heading" className="resume-section-title">Experience</h2>
          </div>

          <div className="resume-timeline">
            {experience.map((exp, i) => (
              <article key={i} className="timeline-block">
                <div className="timeline-dot" aria-hidden="true"></div>
                <h3 className="timeline-title">{exp.title}</h3>
                <p className="timeline-subtitle">{exp.company} • {exp.period}</p>
                <p className="timeline-text">{exp.desc}</p>
                <ul className="timeline-list">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-column" aria-labelledby="education-heading">
          <div className="resume-section-header">
            <div className="icon-badge" aria-hidden="true"><GraduationCap size={20} /></div>
            <h2 id="education-heading" className="resume-section-title">Education</h2>
          </div>

          <div className="resume-timeline">
            {education.map((edu, i) => (
              <article key={i} className="timeline-block">
                <div className="timeline-dot" aria-hidden="true"></div>
                <h3 className="timeline-title">{edu.title}</h3>
                <p className="timeline-subtitle">{edu.institution} • {edu.period}</p>
                <p className="timeline-text">{edu.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="selected-projects-section" aria-labelledby="selected-projects-heading">
        <div className="resume-section-header">
          <div className="icon-badge" aria-hidden="true"><FolderGit2 size={20} /></div>
          <h2 id="selected-projects-heading" className="resume-section-title">Selected Projects</h2>
        </div>

        <div className="selected-projects-grid">
          {selectedProjects.map((project) => (
            <article key={project.name} className="selected-project-card glass-card">
              <div className="selected-project-top">
                <h3 className="selected-project-title">{project.name}</h3>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="selected-project-link"
                    aria-label={`Visit ${project.name} live website (opens in a new tab)`}
                  >
                    <span>Live</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="selected-project-desc">{project.summary}</p>
              {project.tech && (
                <div className="selected-project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="selected-project-tag">{t}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section-v2" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-subtitle">Technical Skills</h2>
        <div className="skills-container-v2">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group-card glass-card">
              <div className="skill-group-header">
                <div className="skill-group-icon" aria-hidden="true">{group.icon}</div>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-pills">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{
        __html: `
        .resume-page .page-header {
          margin-bottom: 28px;
        }

        .resume-page .page-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .resume-page .title-bar {
          width: 50px;
          height: 5px;
          background: var(--accent-color);
          border-radius: 10px;
          box-shadow: 0 0 10px var(--accent-glow);
        }

        .resume-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 48px;
        }

        .resume-section-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .icon-badge {
          width: 44px;
          height: 44px;
          background: #f1f5f9;
          color: #4f46e5;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }

        .resume-section-title {
          font-size: 1.4rem;
          font-weight: 700;
        }

        .resume-timeline {
          position: relative;
          padding-left: 28px;
          border-left: 1px solid var(--border-color);
        }

        .timeline-block {
          position: relative;
          margin-bottom: 24px;
        }

        .timeline-block:last-child {
          margin-bottom: 0;
        }

        .timeline-dot {
          position: absolute;
          left: -33.5px;
          top: 6px;
          width: 10px;
          height: 10px;
          background: var(--accent-color);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--accent-glow);
          border: 2px solid #ffffff;
        }

        .timeline-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .timeline-subtitle {
          font-size: 0.85rem;
          color: #4f46e5;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .timeline-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .timeline-list {
          margin-top: 12px;
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.55;
        }

        .selected-projects-section {
          margin-bottom: 48px;
        }

        .selected-projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .selected-project-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .selected-project-card:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }

        .selected-project-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .selected-project-title {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .selected-project-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #4f46e5;
          background: #eef2ff;
          border: 1px solid rgba(99, 102, 241, 0.22);
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .selected-project-link:hover {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .selected-project-link:focus-visible {
          outline: 2px solid var(--accent-color);
          outline-offset: 2px;
        }

        .selected-project-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .selected-project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: auto;
          padding-top: 4px;
        }

        .selected-project-tag {
          background: #f8fafc;
          color: var(--text-secondary);
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 1px solid var(--border-color);
        }

        .resume-page .section-subtitle {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 24px;
        }

        .skills-container-v2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .skill-group-card {
          padding: 24px;
        }

        .skill-group-card:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }

        .skill-group-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .skill-group-icon {
          color: #4f46e5;
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .skill-group-card h3 {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .skill-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .skill-pill {
          background: #f8fafc;
          color: var(--text-secondary);
          padding: 6px 12px;
          border-radius: 10px;
          font-size: 0.8rem;
          font-weight: 600;
          border: 1px solid var(--border-color);
          transition: all 0.2s ease;
        }

        .skill-pill:hover {
          color: #4f46e5;
          border-color: var(--accent-color);
          transform: translateY(-2px);
          background: #ffffff;
        }

        @media (min-width: 768px) {
          .resume-page .page-title {
            font-size: 2.5rem;
          }
          .resume-section-title,
          .resume-page .section-subtitle {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 900px) {
          .resume-grid,
          .selected-projects-grid,
          .skills-container-v2 {
            grid-template-columns: 1fr;
          }
          .resume-grid {
            gap: 32px;
            margin-bottom: 36px;
          }
          .selected-projects-section {
            margin-bottom: 36px;
          }
          .selected-project-card:last-child:nth-child(odd),
          .skill-group-card:last-child:nth-child(odd) {
            grid-column: auto;
          }
        }
      ` }} />
    </section>
  );
};

export default Resume;
