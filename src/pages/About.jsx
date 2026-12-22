import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Server, Database, Shield, Cpu, Bot, Layers, Cloud } from 'lucide-react';

const About = () => {
  const stats = [
    {
      label: "Years of Experience",
      value: "4+",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      )
    },
    {
      label: "Projects Delivered",
      value: "10+",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    },
    {
      label: "Integrations Built",
      value: "15+",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22v-5" />
          <path d="M9 8V2" />
          <path d="M15 8V2" />
          <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
        </svg>
      )
    },
    {
      label: "Technical Articles",
      value: "22",
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    }
  ];

  const services = [
    {
      icon: <Server size={22} />,
      title: "Backend Development",
      desc: "Architecting multi-tenant SaaS platforms, asynchronous job pipelines (Celery & Redis), and high-throughput backend services using Python, Django, DRF, FastAPI, and Flask."
    },
    {
      icon: <Database size={22} />,
      title: "Data Engineering",
      desc: "Designing relational schemas, query optimization, and vector search architectures with PostgreSQL, pgvector, MySQL, and Redis for data-intensive applications."
    },
    {
      icon: <Shield size={22} />,
      title: "API & Payment Integration",
      desc: "Designing versioned RESTful APIs, webhook pipelines, OAuth/JWT authentication, and Stripe subscription and billing workflows built for reliability and idempotency."
    },
    {
      icon: <Cpu size={22} />,
      title: "Core Engineering & Security",
      desc: "Applying clean OOP architecture, modular system design, automated testing, and API security best practices to keep codebases maintainable as products scale."
    },
    {
      icon: <Bot size={22} />,
      title: "AI, LLMs & Voice Agents",
      desc: "Building production AI systems including RAG pipelines, tool-calling copilots, and real-time voice agents with Gemini Live, OpenAI Realtime, LangChain, and pgvector."
    },
    {
      icon: <Layers size={22} />,
      title: "Odoo & ERP Integrations",
      desc: "Developing custom Odoo ERP modules and building reliable middleware, data synchronization, and API bridges with enterprise systems like SAP."
    },
    {
      icon: <Cloud size={22} />,
      title: "Cloud & DevOps",
      desc: "Containerizing and deploying production workloads with Docker, AWS (EC2, Lambda), Nginx, Gunicorn, and automated CI/CD pipelines for secure, repeatable releases."
    }
  ];

  return (
    <section className="about-page">
      <Helmet>
        <title>About | Suraj Patidar | Software Engineer & Technical Consultant</title>
        <meta name="description" content="Suraj Patidar is a Software Engineer & Technical Consultant specializing in production-ready SaaS platforms, scalable backend architectures, cloud deployment, and AI applications." />
      </Helmet>

      <header className="page-header">
        <h1 className="page-title">About Me</h1>
        <div className="title-bar"></div>
      </header>

      <section className="intro-text">
        <p>
          I am a <strong>Software Engineer &amp; Technical Consultant</strong> specializing in building production-ready SaaS platforms, scalable backend architectures, and AI-powered applications. I work across the full software development lifecycle, from system architecture and API development to cloud infrastructure, integrations, and deployment. My focus is on engineering reliable, secure, and scalable solutions that solve real-world business problems.
        </p>
        <p>
          Partnering with founders, startups, and engineering teams, I deliver end-to-end systems powered by <strong>Python (Django, FastAPI, Flask)</strong>, <strong>React &amp; Next.js</strong>, and modern AI workflows including <strong>LLMs, RAG pipelines, and real-time voice agents</strong>.
        </p>
      </section>

      <div className="stats-grid" aria-label="Career highlights">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card glass-card">
            <div className="stat-icon" aria-hidden="true">{stat.icon}</div>
            <div className="stat-info">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="services-section">
        <h2 className="section-subtitle">Technical Expertise</h2>
        <div className="services-grid">
          {services.map((s, i) => (
            <article key={i} className="service-card glass-card">
              <div className="service-icon-wrapper" aria-hidden="true">{s.icon}</div>
              <div className="service-body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .page-header {
          margin-bottom: 24px;
        }

        .page-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .title-bar {
          width: 50px;
          height: 5px;
          background: var(--accent-color);
          border-radius: 10px;
          box-shadow: 0 0 10px var(--accent-glow);
        }

        .intro-text {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.75;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 36px;
        }

        .stat-card {
          padding: 18px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 12px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .stat-card:hover {
          transform: translateY(-2px);
        }

        .stat-icon {
          color: #4f46e5;
          background: #f1f5f9;
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }

        .stat-info {
          min-width: 0;
        }

        .stat-value {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          line-height: 1.35;
        }

        .section-subtitle {
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .service-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .service-icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #f1f5f9;
          border: 1px solid var(--border-color);
          color: #4f46e5;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .service-body h3 {
          margin-bottom: 6px;
          font-size: 1.05rem;
          font-weight: 700;
        }

        .service-body p {
          color: var(--text-secondary);
          font-size: 0.92rem;
          line-height: 1.6;
        }

        /* Tablet & Desktop Overrides */
        @media (min-width: 640px) {
          .stats-grid {
            gap: 16px;
          }
          .stat-card {
            flex-direction: row;
            align-items: center;
            text-align: left;
            padding: 20px;
            gap: 14px;
          }
        }

        @media (min-width: 768px) {
          .page-header {
            margin-bottom: 28px;
          }
          .page-title {
            font-size: 2.5rem;
          }
          .intro-text {
            font-size: 1.06rem;
            margin-bottom: 36px;
          }
          .stats-grid {
            margin-bottom: 44px;
          }
          .section-subtitle {
            font-size: 1.5rem;
            margin-bottom: 24px;
          }
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }
          .service-card {
            flex-direction: row;
            align-items: flex-start;
            padding: 24px;
            gap: 16px;
          }
          .service-card:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
        }

        @media (min-width: 1200px) {
          .stats-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 16px;
          }
          .stat-card {
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            padding: 20px;
            gap: 12px;
          }
        }
      ` }} />
    </section>
  );
};

export default About;
