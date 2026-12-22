import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Briefcase, CheckCircle2, Download, Copy, Check, Twitter } from 'lucide-react';
import avatar from '../assets/avatar.png';

const Sidebar = () => {
  const [copied, setCopied] = useState(false);

  const contactInfo = [
    {
      icon: <Mail size={16} />,
      label: 'Email',
      value: 'iamsurajpatidar@gmail.com',
      isCopyable: true
    },
    {
      icon: <MapPin size={16} />,
      label: 'Location',
      value: 'India'
    },
    {
      icon: <Briefcase size={16} />,
      label: 'Focus',
      value: 'SaaS Architecture & AI/ML'
    },
    {
      icon: <CheckCircle2 size={16} />,
      label: 'Availability',
      value: 'Open for Consulting & Projects'
    },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('iamsurajpatidar@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="glass-card sidebar">
      <div className="profile-container">
        <div className="avatar-wrapper">
          <img src={avatar} alt="Suraj Patidar" className="profile-img" />
          <div className="online-indicator"></div>
        </div>
        <div className="profile-info">
          <p className="profile-name">Suraj Patidar</p>
          <div className="profile-badge-container">
            <span className="tech-badge">Software Engineer</span>
            <span className="tech-badge">Technical Consultant</span>
          </div>
        </div>
      </div>

      <div className="separator"></div>

      <div className="contact-list">
        {contactInfo.map((info, index) => (
          <div key={index} className="contact-item">
            <div className="contact-icon">{info.icon}</div>
            <div className="contact-text">
              <p className="contact-label">{info.label}</p>
              <div className="contact-value-wrapper">
                {info.link ? (
                  <a href={info.link} target="_blank" rel="noopener noreferrer" className="contact-link-sidebar">
                    {info.value}
                  </a>
                ) : (
                  <p className="contact-value">{info.value}</p>
                )}
                {info.isCopyable && (
                  <button
                    type="button"
                    className="small-copy-btn"
                    onClick={handleCopyEmail}
                    title="Copy Email"
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-actions">
        <a href="/Suraj-Patidar-Resume.pdf" download="Suraj-Patidar-Resume.pdf" className="btn btn-primary download-btn">
          <Download size={16} />
          Download CV
        </a>
      </div>

      <div className="separator"></div>

      <div className="social-links">
        <a href="https://github.com/iamsurajpatidar18" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><Github size={18} /></a>
        <a href="https://in.linkedin.com/in/surajpatidar" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
        <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={18} /></a>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .sidebar {
          padding: 24px;
          width: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .profile-container {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .avatar-wrapper {
          position: relative;
          width: 80px;
          height: 80px;
          border-radius: 20px;
          overflow: hidden;
          background: #f1f5f9;
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 15%;
        }

        .online-indicator {
          position: absolute;
          bottom: 6px;
          right: 6px;
          width: 12px;
          height: 12px;
          background: var(--success-color);
          border-radius: 50%;
          border: 2px solid #ffffff;
        }

        .profile-info {
          text-align: left;
        }

        .profile-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .profile-badge-container {
          display: flex;
          gap: 6px;
          justify-content: flex-start;
          flex-wrap: wrap;
        }

        .tech-badge {
          background: #f1f5f9;
          color: #4f46e5;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 600;
          border: 1px solid var(--border-color);
        }

        .separator {
          height: 1px;
          background: #f1f5f9;
          width: 100%;
        }

        .contact-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .contact-item {
          display: flex;
          gap: 12px;
          align-items: center;
          min-width: 0;
        }

        .contact-icon {
          width: 34px;
          height: 34px;
          background: #f8fafc;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4f46e5;
          border: 1px solid #f1f5f9;
          flex-shrink: 0;
        }

        .contact-text {
          min-width: 0;
        }

        .contact-label {
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .contact-value-wrapper {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .contact-value, .contact-link-sidebar {
          font-size: 0.85rem;
          color: var(--text-primary);
          font-weight: 500;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .small-copy-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 6px;
          background: #f8fafc;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .small-copy-btn:hover {
          color: #4f46e5;
          border-color: rgba(99, 102, 241, 0.25);
          background: #eef2ff;
        }

        .sidebar-actions .btn {
          width: 100%;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 12px;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          border: 1px solid #f1f5f9;
        }

        .social-icon:hover {
          color: #4f46e5;
          border-color: rgba(99, 102, 241, 0.25);
          background: #eef2ff;
        }

        @media (min-width: 640px) and (max-width: 1023px) {
          .contact-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Desktop Overrides */
        @media (min-width: 1024px) {
          .sidebar {
            padding: 32px;
            width: var(--sidebar-width);
            flex-shrink: 0;
            position: sticky;
            top: 40px;
            gap: 24px;
          }
          .profile-container {
            flex-direction: column;
            text-align: center;
            gap: 0;
          }
          .avatar-wrapper {
            width: 160px;
            height: 160px;
            border-radius: 32px;
            margin-bottom: 20px;
          }
          .profile-info {
            text-align: center;
          }
          .profile-name {
            font-size: 1.6rem;
            margin-bottom: 12px;
          }
          .profile-badge-container {
            justify-content: center;
            gap: 8px;
          }
          .tech-badge {
            padding: 4px 12px;
            font-size: 0.75rem;
          }
          .contact-list {
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .contact-icon {
            width: 36px;
            height: 36px;
          }
          .contact-value, .contact-link-sidebar {
            font-size: 0.85rem;
          }
        }
      ` }} />
    </aside>
  );
};

export default Sidebar;
