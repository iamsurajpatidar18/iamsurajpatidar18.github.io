import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ExternalLink, AudioLines, Building2, Anchor, CreditCard, BarChart3, Languages, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "AoorAlNibras",
      category: "AI Voice & Copilot Platform",
      desc: "Bilingual (Arabic & English) AI voice sales agent and text copilot platform automating live customer calls, inventory lookups, and post-call summaries while preventing fabricated prices or orders. Built the backend platform and real-time AI workflows in Python and FastAPI—integrating Gemini Live, OpenAI Realtime, and ElevenLabs with live SAP/Odoo tool calls, pgvector RAG, Redis/Celery async jobs, call transcription, human handoff, and output guardrails.",
      tech: ["Python", "FastAPI", "Gemini Live", "OpenAI Realtime", "ElevenLabs", "PostgreSQL", "pgvector", "Redis", "Celery", "SAP / Odoo"],
      icon: <AudioLines size={28} />,
      highlight: "Realtime AI Voice"
    },
    {
      title: "MyPrimePG",
      category: "SaaS Platform",
      desc: "Cloud-based PG and co-living property management SaaS centralizing room and bed occupancy, tenant records, rent payment workflows, and complaint tracking across properties. Designed to replace manual spreadsheets with streamlined daily operations for PG owners.",
      tech: ["SaaS Platform", "Tailwind CSS"],
      icon: <Building2 size={28} />,
      highlight: "PG Management SaaS",
      url: "https://myprimepg.com"
    },
    {
      title: "MarinaPy",
      category: "SaaS Platform",
      desc: "Cloud marina management and berth booking platform unifying slip reservations, invoicing, payments, and boater self-service across multi-role portals. Contributed to backend REST APIs for booking workflows, role-based permissions, and administrative operations.",
      tech: ["Python", "Django", "Django REST Framework", "PostgreSQL"],
      icon: <Anchor size={28} />,
      highlight: "Marina Management",
      url: "https://marinapy.com"
    },
    {
      title: "Upstrm",
      category: "Fintech",
      desc: "Digital asset commerce platform requiring reliable server-side checkout and transaction processing. Built Flask backend services, integrated the Stripe payment gateway for digital asset purchases, and implemented server-side performance optimizations.",
      tech: ["Python", "Flask", "Stripe", "JavaScript"],
      icon: <CreditCard size={28} />,
      highlight: "Stripe Integration",
      url: "https://upstrm.io"
    },
    {
      title: "Sharelyze",
      category: "Analytics",
      desc: "File sharing and engagement analytics platform providing visibility into how shared documents are accessed. Contributed to backend services and REST APIs for file upload workflows, sharing controls, and real-time view and download tracking.",
      tech: ["Python", "Django", "Django REST Framework", "React"],
      icon: <BarChart3 size={28} />,
      highlight: "File Analytics"
    },
    {
      title: "Feltiv",
      category: "Media Localization",
      desc: "Media localization and content governance platform supporting translation, dubbing, subtitling, and accessibility workflows. Contributed to Django backend modules, media processing pipelines, and API logic for voice automation and subtitling.",
      tech: ["Python", "Django", "Django REST Framework"],
      icon: <Languages size={28} />,
      highlight: "Media Automation",
      url: "https://www.feltiv.com"
    },
    {
      title: "Stratalyze Price Tracker",
      category: "Data & API Engineering",
      desc: "Stratalyze Price Tracker is a Python-based solution using Selenium and FastAPI to scrape, monitor, and store product prices from South African e-commerce websites. It provides price-tracking data through APIs for pricing analysis and insights.",
      tech: ["Python", "FastAPI", "Selenium", "Web Scraping", "REST APIs"],
      icon: <TrendingUp size={28} />,
      highlight: "Price Tracking APIs"
    }
  ];

  return (
    <section className="portfolio-page">
      <Helmet>
        <title>Portfolio | Suraj Patidar | SaaS, Backend & AI Projects</title>
        <meta name="description" content="Selected engineering projects by Suraj Patidar, covering real-time AI voice systems, multi-tenant SaaS platforms, Stripe payment integrations, and scalable Python/Django/FastAPI backends." />
      </Helmet>

      <header className="page-header">
        <h1 className="page-title">Portfolio</h1>
        <div className="title-bar"></div>
      </header>

      <div className="projects-container">
        {projects.map((project, i) => (
          <article 
            key={i} 
            className="project-card-premium glass-card"
          >
            <div className="project-preview" aria-hidden="true">
              <div className="project-badge">{project.highlight}</div>
              <div className="preview-visual">
                <div className="preview-icon-box">
                  {project.icon}
                </div>
                <span className="preview-monogram">{project.title}</span>
              </div>
            </div>
            
            <div className="project-details">
              <div className="project-meta">
                <p className="project-cat">{project.category}</p>
                <h2 className="project-name">{project.title}</h2>
              </div>
              <p className="project-description">{project.desc}</p>
              <div className="project-footer">
                <div className="project-tags">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="p-tag">{t}</span>
                  ))}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                    aria-label={`Visit ${project.title} live website (opens in a new tab)`}
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .projects-container {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
        }

        .project-card-premium {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .project-card-premium:last-child:nth-child(odd) {
          grid-column: 1 / -1;
        }

        .project-card-premium:last-child:nth-child(odd) .project-preview {
          max-height: 240px;
        }

        .project-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          overflow: hidden;
          background:
            radial-gradient(rgba(99, 102, 241, 0.14) 1px, transparent 1px),
            linear-gradient(135deg, #f8fafc 0%, #eef2ff 55%, #ecfeff 100%);
          background-size: 18px 18px, 100% 100%;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preview-visual {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding-top: 14px;
        }

        .preview-icon-box {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(99, 102, 241, 0.18);
          color: #4f46e5;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(99, 102, 241, 0.1);
          transition: transform 0.3s ease;
        }

        .project-card-premium:hover .preview-icon-box {
          transform: translateY(-2px);
        }

        .preview-monogram {
          font-family: 'Outfit', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: -0.01em;
        }

        .project-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #ffffff;
          color: #4f46e5;
          padding: 5px 11px;
          border-radius: 8px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .project-details {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          flex: 1;
        }

        .project-cat {
          font-size: 0.78rem;
          color: #4f46e5;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 4px;
        }

        .project-name {
          font-size: 1.35rem;
          font-weight: 700;
        }

        .project-description {
          font-size: 0.93rem;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        .project-footer {
          margin-top: auto;
          padding-top: 4px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .project-tags {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
        }

        .p-tag {
          font-size: 0.75rem;
          background: #f1f5f9;
          color: var(--text-secondary);
          padding: 4px 10px;
          border-radius: 6px;
          border: 1px solid var(--border-color);
          font-weight: 600;
        }

        .project-live-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          align-self: flex-start;
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 0.84rem;
          font-weight: 600;
          color: #4f46e5;
          background: #eef2ff;
          border: 1px solid rgba(99, 102, 241, 0.22);
          transition: all 0.2s ease;
        }

        .project-live-link:hover {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
          transform: translateY(-1px);
        }

        .project-live-link:focus-visible {
          outline: 2px solid var(--accent-color);
          outline-offset: 2px;
        }

        @media (max-width: 900px) {
          .projects-container {
            grid-template-columns: 1fr;
          }
          .project-card-premium:last-child:nth-child(odd) {
            grid-column: auto;
          }
          .project-card-premium:last-child:nth-child(odd) .project-preview {
            max-height: none;
          }
          .project-details {
            padding: 20px;
          }
        }
      ` }} />
    </section>
  );
};

export default Portfolio;
