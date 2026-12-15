import { useCallback, useEffect, useRef, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiCodechef, SiLeetcode } from "react-icons/si";

import "./Portfolio.css";
import {
  achievements,
  contactLinks,
  education,
  experience,
  featuredProjects,
  highlight,
  links,
  nav,
  otherProjects,
  person,
  skills,
} from "../data/profile";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Highlights standalone figures (68.2K+, 75%, 3,950+, 14 …) without touching
 * numbers that are part of a word: BM25, bge-m3, p95, Stage-2, 5-step.
 */
const METRIC = /(?<![\w-])(\d[\d,]*(?:\.\d+)?(?:K\+|\+|%)?)(?![\w-])/g;
const YEAR = /^(?:19|20)\d{2}$/;

function Metric({ children }) {
  const parts = children.split(METRIC);

  return parts.map((part, i) => {
    if (i % 2 === 0) return part;

    // Calendar years and the tail of a range ("2024–25") are not figures
    // worth shouting about; highlighting them only dilutes the real ones.
    const followsDash = /[–—-]\s*$/.test(parts[i - 1] || "");
    if (YEAR.test(part) || followsDash) return part;

    return (
      <b key={i} className="metric">
        {part}
      </b>
    );
  });
}

function SectionHeading({ id, children }) {
  return (
    <h2 id={id} className="section-heading">
      <span>{children}</span>
      <i aria-hidden="true" />
    </h2>
  );
}

function Project({ project, featured }) {
  return (
    <article className={`project${featured ? " project-featured" : ""}`}>
      <h3 className="project-title">{project.title}</h3>

      <ul className="stack" aria-label="Tech stack">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <ul className="bullets">
        {project.points.map((point) => (
          <li key={point}>
            <Metric>{point}</Metric>
          </li>
        ))}
      </ul>

      <a
        className="inline-link"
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

  /* Keep the nav in step with whichever section is on screen. */
  useEffect(() => {
    const targets = nav
      .filter((i) => i.type === "scroll")
      .map((i) => ({ label: i.label, el: document.getElementById(i.target) }))
      .filter((t) => t.el);

    if (!targets.length) return undefined;

    let frame = 0;

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;

        if (bottom) {
          setActiveSection(targets[targets.length - 1].label);
          return;
        }

        let current = targets[0].label;
        for (const t of targets) {
          if (t.el.getBoundingClientRect().top <= 140) current = t.label;
        }
        setActiveSection(current);
      });
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  /* ---------------- COPY EMAIL ---------------- */

  const copyEmail = useCallback(async () => {
    let ok = false;

    try {
      await navigator.clipboard.writeText(person.email);
      ok = true;
    } catch {
      // Clipboard API unavailable or blocked — fall back to a throwaway
      // textarea so the button still does something useful.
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
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    setShowCursor(true);

    const moveCursor = (e) => {
      const dot = cursorRef.current;
      if (!dot) return;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.opacity = "1";
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  /* ================= RENDER ================= */

  return (
    <div className="shell">
      {/* ================= SIDEBAR ================= */}

      <header className="sidebar">
        <div className="sidebar-inner">
          <p className="eyebrow">{person.role}</p>

          <h1 className="name">{person.name}</h1>

          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {person.status}
          </p>

          <div className="intro">
            <p>
              2026 B.Tech CSE graduate, IIIT Pune. Backend developer with ~1
              year at <strong>Wiingy</strong> building notification, VoIP call
              dispatch, CRM and event pipelines.
            </p>
            <p>
              Mostly Node.js, TypeScript, MySQL, Redis, BullMQ and AWS.
              Interested in distributed systems and AI-backed backends.
            </p>
          </div>

          <nav className="nav" aria-label="Section navigation">
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  {item.type === "external" ? (
                    <a
                      className="nav-link"
                      href={item.target}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="nav-rule" aria-hidden="true" />
                      <span className="nav-text">{item.label}</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={`nav-link${
                        activeSection === item.label ? " is-active" : ""
                      }`}
                      onClick={() => handleNavClick(item)}
                    >
                      <span className="nav-rule" aria-hidden="true" />
                      <span className="nav-text">{item.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="socials">
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={links.leetcode} target="_blank" rel="noopener noreferrer">
              <SiLeetcode aria-hidden="true" />
              <span className="sr-only">LeetCode</span>
            </a>
            <a href={links.codechef} target="_blank" rel="noopener noreferrer">
              <SiCodechef aria-hidden="true" />
              <span className="sr-only">CodeChef</span>
            </a>
            <a href={`mailto:${person.email}`}>
              <FaEnvelope aria-hidden="true" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </header>

      {/* ================= CONTENT ================= */}

      <main className="content">
        {/* OPENING STATEMENT */}

        <aside className="highlight">
          <p className="highlight-label">{highlight.label}</p>
          {highlight.lines.map((line) => (
            <p key={line} className="highlight-line">
              <Metric>{line}</Metric>
            </p>
          ))}
        </aside>

        {/* EXPERIENCE */}

        <section id="experience" aria-labelledby="experience-heading">
          <SectionHeading id="experience-heading">Experience</SectionHeading>

          {experience.map((job) => (
            <article key={job.id} className="entry">
              <p className="entry-meta">
                {job.period}
                <span className="entry-meta-sub">{job.location}</span>
              </p>

              <div className="entry-body">
                <h3 className="entry-title">
                  {job.title} · {job.company}
                  <span className="entry-note">{job.companyNote}</span>
                </h3>

                <ul className="bullets">
                  {job.points.map((point) => (
                    <li key={point}>
                      <Metric>{point}</Metric>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* PROJECTS */}

        <section id="projects" aria-labelledby="projects-heading">
          <SectionHeading id="projects-heading">Projects</SectionHeading>

          <div className="projects-featured">
            {featuredProjects.map((project) => (
              <Project key={project.id} project={project} featured />
            ))}
          </div>

          <div className="projects-other">
            {otherProjects.map((project) => (
              <Project key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section id="skills" aria-labelledby="skills-heading">
          <SectionHeading id="skills-heading">Skills</SectionHeading>

          <dl className="skills">
            {skills.map((group) => (
              <div key={group.group} className="skill-row">
                <dt>{group.group}</dt>
                <dd>
                  <ul className="stack">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ACHIEVEMENTS */}

        <section id="achievements" aria-labelledby="achievements-heading">
          <SectionHeading id="achievements-heading">
            Achievements
          </SectionHeading>

          <ul className="achievements">
            {achievements.map((item) => (
              <li key={item}>
                <Metric>{item}</Metric>
              </li>
            ))}
          </ul>
        </section>

        {/* EDUCATION */}

        <section id="education" aria-labelledby="education-heading">
          <SectionHeading id="education-heading">Education</SectionHeading>

          {education.map((item) => (
            <article key={item.id} className="entry">
              <p className="entry-meta">{item.period}</p>
              <div className="entry-body">
                <h3 className="entry-title">{item.degree}</h3>
                <p className="entry-sub">{item.school}</p>
              </div>
            </article>
          ))}
        </section>

        {/* CONTACT */}

        <section id="contact" aria-labelledby="contact-heading">
          <SectionHeading id="contact-heading">Contact</SectionHeading>

          <p className="contact-lead">
            Open to full-time SDE, backend and AI engineer roles. The inbox is
            the fastest way to reach me.
          </p>

          <p className="contact-email">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <button type="button" onClick={copyEmail} className="copy-btn">
              {copied ? "Copied" : "Copy"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </p>

          <ul className="contact-links">
            {contactLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.text}</span>
                </a>
              </li>
            ))}
            <li>
              <span className="contact-label">Location</span>
              <span className="contact-value">{person.location}</span>
            </li>
          </ul>
        </section>
      </main>

      {showCursor && (
        <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      )}
    </div>
  );
}
