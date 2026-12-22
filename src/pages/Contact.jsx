import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, Linkedin, Github, MapPin, MessageCircle, ExternalLink, ArrowRight } from 'lucide-react';

const Contact = () => {
  const contactLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin size={22} />,
      value: "in/surajpatidar",
      url: "https://in.linkedin.com/in/surajpatidar",
      color: "#0077b5",
      isExternal: true,
      ariaLabel: "Visit Suraj Patidar on LinkedIn (opens in a new tab)"
    },
    {
      name: "GitHub",
      icon: <Github size={22} />,
      value: "iamsurajpatidar18",
      url: "https://github.com/iamsurajpatidar18",
      color: "#333333",
      isExternal: true,
      ariaLabel: "Visit Suraj Patidar on GitHub (opens in a new tab)"
    },
    {
      name: "Email",
      icon: <Mail size={22} />,
      value: "iamsurajpatidar@gmail.com",
      url: "mailto:iamsurajpatidar@gmail.com",
      color: "#ea4335",
      isExternal: false,
      ariaLabel: "Send an email to iamsurajpatidar@gmail.com"
    }
  ];

  return (
    <section className="contact-page-v3">
      <Helmet>
        <title>Contact | Suraj Patidar | Software Engineer & Technical Consultant</title>
        <meta name="description" content="Connect with Suraj Patidar via Email, LinkedIn, or GitHub regarding software engineering roles, SaaS architecture, backend engineering, and AI collaborations." />
      </Helmet>

      <header className="page-header">
        <h1 className="page-title">Get in Touch</h1>
        <div className="title-bar"></div>
      </header>

      <section className="contact-hero">
        <div className="hero-content">
          <h2 className="hero-title">
            Let&apos;s build <span className="accent-text">scalable software</span> together.
          </h2>
          <p className="hero-subtitle">
            Reach out regarding software engineering opportunities, SaaS architecture, backend systems, or AI application collaborations. Connect directly via email, LinkedIn, or GitHub.
          </p>
        </div>
      </section>

      <div className="contact-grid-v3">
        {contactLinks.map((link) => (
          <motion.a
            key={link.name}
            href={link.url}
            target={link.isExternal ? "_blank" : undefined}
            rel={link.isExternal ? "noopener noreferrer" : undefined}
            aria-label={link.ariaLabel}
            className="contact-card-v3 glass-card"
            whileHover={{ y: -6, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div
              className="card-icon-v3"
              style={{ color: link.color, background: `${link.color}12` }}
              aria-hidden="true"
            >
              {link.icon}
            </div>
            <div className="card-info-v3">
              <span className="card-label-v3">{link.name}</span>
              <p className="card-value-v3">{link.value}</p>
            </div>
            <div className="card-arrow-v3" aria-hidden="true">
              {link.isExternal ? <ExternalLink size={18} /> : <ArrowRight size={18} />}
            </div>
          </motion.a>
        ))}
      </div>

      <section className="additional-info-v3 glass-card" aria-label="Contact details">
        <div className="info-item-v3">
          <MapPin className="info-icon-v3" aria-hidden="true" />
          <div>
            <h3>Location</h3>
            <p>India</p>
          </div>
        </div>
        <div className="info-item-v3">
          <MessageCircle className="info-icon-v3" aria-hidden="true" />
          <div>
            <h3>Direct Contact</h3>
            <p>Email or LinkedIn</p>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-page-v3 {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .contact-page-v3 .page-header {
          margin-bottom: 0;
        }

        .contact-page-v3 .page-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .contact-page-v3 .title-bar {
          width: 50px;
          height: 5px;
          background: var(--accent-color);
          border-radius: 10px;
          box-shadow: 0 0 10px var(--accent-glow);
        }

        .contact-hero {
          padding: 8px 0;
          text-align: left;
        }

        .hero-title {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .accent-text {
          color: #4f46e5;
          position: relative;
        }

        .hero-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 700px;
          line-height: 1.65;
        }

        .contact-grid-v3 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .contact-card-v3 {
          display: flex;
          align-items: center;
          padding: 20px;
          gap: 16px;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          min-width: 0;
        }

        .contact-card-v3:focus-visible {
          outline: 2px solid var(--accent-color);
          outline-offset: 3px;
          border-color: var(--accent-color);
        }

        .card-icon-v3 {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-info-v3 {
          flex: 1;
          min-width: 0;
        }

        .card-label-v3 {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          display: block;
          margin-bottom: 4px;
        }

        .card-value-v3 {
          font-size: 0.96rem;
          font-weight: 600;
          color: var(--text-primary);
          overflow-wrap: anywhere;
        }

        .card-arrow-v3 {
          color: var(--text-muted);
          opacity: 0.45;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .contact-card-v3:hover .card-arrow-v3,
        .contact-card-v3:focus-visible .card-arrow-v3 {
          opacity: 1;
          color: #4f46e5;
          transform: translateX(4px);
        }

        .additional-info-v3 {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 24px;
          gap: 20px;
        }

        .info-item-v3 {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .info-icon-v3 {
          color: #4f46e5;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }

        .info-item-v3 h3 {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 4px;
        }

        .info-item-v3 p {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        @media (min-width: 768px) {
          .contact-page-v3 {
            gap: 40px;
          }
          .contact-page-v3 .page-title {
            font-size: 2.5rem;
          }
          .contact-hero {
            padding: 16px 0;
          }
          .hero-title {
            font-size: 2.6rem;
            margin-bottom: 20px;
          }
          .hero-subtitle {
            font-size: 1.1rem;
          }
          .contact-grid-v3 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }
          .contact-card-v3 {
            padding: 26px;
            gap: 20px;
          }
          .contact-card-v3:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
          .card-icon-v3 {
            width: 56px;
            height: 56px;
            border-radius: 16px;
          }
          .card-value-v3 {
            font-size: 1.05rem;
          }
          .additional-info-v3 {
            flex-direction: row;
            justify-content: space-around;
            align-items: center;
            padding: 32px;
            gap: 32px;
          }
          .info-icon-v3 {
            width: 28px;
            height: 28px;
          }
          .info-item-v3 p {
            font-size: 1.08rem;
          }
        }
      ` }} />
    </section>
  );
};

export default Contact;
