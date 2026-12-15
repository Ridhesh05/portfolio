import { useCallback, useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaRegFileAlt,
} from "react-icons/fa";
import { SiCodechef, SiLeetcode } from "react-icons/si";

import "./Portfolio.css";
import {
  achievements,
  contactLinks,
  education,
  experience,
  featuredProjects,
  links,
  nav,
  otherProjects,
  person,
  skills,
} from "../data/profile";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function ProjectCard({ project, featured }) {
  return (
    <article className={`project-card${featured ? " featured" : ""}`}>
      <h3 className="project-title">{project.title}</h3>

      <ul className="tech-chips" aria-label="Tech stack">
        {project.tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      <ul className="project-points">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <a
        className="project-link"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub <span aria-hidden="true">↗</span>
        <span className="sr-only">{` — ${project.title} (opens in a new tab)`}</span>
      </a>
    </article>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("EXPERIENCE");
  const [copied, setCopied] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const cursorRef = useRef(null);
  const copyTimer = useRef(null);

  /* ---------------- NAVIGATION ---------------- */

  const handleNavClick = useCallback((item) => {
    setActiveSection(item.label);

    const section = document.getElementById(item.target);
    if (!section) return;

    section.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  /* ---------------- COPY EMAIL ---------------- */

  const copyEmail = useCallback(async () => {
    let ok = false;

    try {
      await navigator.clipboard.writeText(person.email);
      ok = true;
    } catch {
      // Clipboard API is unavailable or was blocked — fall back to a
      // throwaway textarea so the button still does something useful.
      const field = document.createElement("textarea");
      field.value = person.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      field.remove();
    }

    if (!ok) return;

    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1800);
  }, []);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  /* ---------------- CUSTOM CURSOR ---------------- */

  useEffect(() => {
    // Pointless (and in the way) on touch screens.
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    setShowCursor(true);

    const moveCursor = (e) => {
      const dot = cursorRef.current;
      if (!dot) return;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      // Keep it hidden until the pointer first moves, so it never flashes
      // in the top-left corner on load.
      dot.style.opacity = "1";
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  /* ================= RENDER ================= */

  return (
    <div className="container">
      {/* ================= LEFT ================= */}

      <header className="left-section">
        <div className="hero">
          <p className="role">{person.role}</p>
          <p className="status">{person.status}</p>

          <h1 className="title">
            Hello, I&apos;m <br /> {person.name}
          </h1>

          <div className="intro-text">
            <p>
              2026 <strong>B.Tech CSE</strong> graduate (IIIT Pune). Backend
              developer with ~1 year at <strong>Wiingy</strong> building
              notification, VoIP call dispatch, CRM, and event pipelines on{" "}
              <strong>Node.js</strong>, <strong>TypeScript</strong>,{" "}
              <strong>MySQL</strong>, <strong>Redis</strong>,{" "}
              <strong>BullMQ</strong> and <strong>AWS</strong>.
            </p>
            <p>
              Interested in distributed systems and AI-backed backends.
            </p>
            <p className="location">
              <span aria-hidden="true">📍</span> {person.location}
            </p>
          </div>
        </div>

        <div className="cube-stage" aria-hidden="true">
          <div className="cube">
            <span className="cube-face cube-front" />
            <span className="cube-face cube-back" />
            <span className="cube-face cube-right" />
            <span className="cube-face cube-left" />
            <span className="cube-face cube-top" />
            <span className="cube-face cube-bottom" />
          </div>
        </div>

        <nav className="nav" aria-label="Section navigation">
          <ul>
            {nav.map((item) => (
              <li key={item.id} className="nav-item">
                <span className="nav-id" aria-hidden="true">
                  {item.id}
                </span>
                <span className="nav-line" aria-hidden="true" />

                {item.type === "external" ? (
                  <a
                    className="nav-label"
                    href={item.target}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className={`nav-label${
                      activeSection === item.label ? " active" : ""
                    }`}
                    onClick={() => handleNavClick(item)}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="link-icons-row">
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            <FaGithub className="icon" aria-hidden="true" /> GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="icon" aria-hidden="true" /> LinkedIn
          </a>
          <a href={`mailto:${person.email}`}>
            <FaEnvelope className="icon" aria-hidden="true" /> Email
          </a>
          <a href={links.leetcode} target="_blank" rel="noopener noreferrer">
            <SiLeetcode className="icon" aria-hidden="true" /> LeetCode
          </a>
          <a href={links.codechef} target="_blank" rel="noopener noreferrer">
            <SiCodechef className="icon" aria-hidden="true" /> CodeChef
          </a>
          <a href={person.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FaRegFileAlt className="icon" aria-hidden="true" /> Resume
          </a>
        </div>
      </header>

      {/* ================= RIGHT ================= */}

      <main className="right-section">
        {/* EXPERIENCE */}

        <section id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>

          {experience.map((job) => (
            <article key={job.id} className="experience-card">
              <div className="experience-head">
                <h3>
                  {job.company}{" "}
                  <span className="company-note">({job.companyNote})</span>
                </h3>
                <p className="experience-meta">
                  {job.title} · {job.type}
                </p>
                <p className="experience-meta dim">
                  {job.period} · {job.location}
                </p>
              </div>

              <ul className="project-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* PROJECTS */}

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="section-title">
            Projects
          </h2>

          <div className="projects-featured">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>

          <h3 className="subsection-title">Other projects</h3>

          <div className="projects-other">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-title">
            Skills
          </h2>

          <div className="skills-grid">
            {skills.map((group) => (
              <div key={group.group} className="skill-group">
                <h3 className="skill-group-title">{group.group}</h3>
                <ul className="tech-chips">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section id="achievements" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading" className="section-title">
            Achievements
          </h2>

          <ul className="achievements-list">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* EDUCATION */}

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading" className="section-title">
            Education
          </h2>

          {education.map((item) => (
            <div key={item.id} className="education-card">
              <h3>{item.degree}</h3>
              <p className="experience-meta">
                {item.school} · {item.period}
              </p>
            </div>
          ))}
        </section>

        {/* CONTACT */}

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>

          <div className="contact-box">
            <p className="contact-row">
              <span aria-hidden="true">📧</span>
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <button type="button" onClick={copyEmail} className="copy-btn">
                Copy
              </button>
              <span
                className={`copy-toast${copied ? " visible" : ""}`}
                role="status"
                aria-live="polite"
              >
                {copied ? "Copied" : ""}
              </span>
            </p>

            {contactLinks.map((item) => (
              <p key={item.href} className="contact-row">
                <span aria-hidden="true">🔗</span>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                  <span className="contact-url"> — {item.text}</span>
                </a>
              </p>
            ))}

            <p className="contact-row">
              <span aria-hidden="true">📍</span> {person.location}
            </p>
          </div>
        </section>
      </main>

      {showCursor && <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />}
    </div>
  );
}
