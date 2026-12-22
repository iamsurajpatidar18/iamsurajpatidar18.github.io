import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Server, Database, Shield, Cpu, Bot, Layers, Cloud } from 'lucide-react';

const About = () => {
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
          margin-bottom: 36px;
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
        @media (min-width: 768px) {
          .page-header {
            margin-bottom: 28px;
          }
          .page-title {
            font-size: 2.5rem;
          }
          .intro-text {
            font-size: 1.06rem;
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
      ` }} />
    </section>
  );
};

export default About;
