
"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING",
    title: "Customer Churn Prediction",
    description:
      "A machine learning project exploring customer churn prediction using CatBoost, Python, and exploratory data analysis.",
    stack: "Python · CatBoost · Pandas",
    image: "/images/projects/churn-prediction.jpg",
    imageAlt: "Customer churn prediction project",
    href: "https://github.com/miansemab/customer-churn-prediction",
  },
  {
    number: "02",
    category: "AI / WEB APPLICATION",
    title: "AI Interview System",
    description:
      "A Django-based interview simulator designed to help candidates practise technical interviews and review structured feedback.",
    stack: "Python · Django · JavaScript",
    image: "/images/projects/ai-interview.jpg",
    imageAlt: "AI interview system project",
    href: "https://github.com/miansemab/AI-Interview-System",
  },
  {
    number: "03",
    category: "NLP / CLASSIFICATION",
    title: "Customer Support Intent Classifier",
    description:
      "An exploration of text classification for identifying customer support intents from written requests.",
    stack: "Python · Machine Learning · NLP",
    image: "/images/projects/intent-classifier.jpg",
    imageAlt: "Customer support intent classifier",
    href: "https://github.com/miansemab/Customer-Support-Intent-Classifier",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "AI & Data",
    description: "Intelligent systems and working with data",
    skills: [
      "Machine Learning",
      "Data Analysis",
      "Python",
    ],
  },
  {
    number: "02",
    title: "Web Development",
    description: "Building websites and web applications",
    skills: [
      "Full-Stack Development",
      "Front-End Development",
      "Back-End Web Development",
      "HTML5",
      "Cascading Style Sheets (CSS)",
      "React",
      "Next.js",
      "TypeScript",
      "Django",
      "Git & GitHub",
    ],
  },
  {
    number: "03",
    title: "WordPress & Web Design",
    description: "Website creation and customization",
    skills: [
      "WordPress",
      "WordPress Design",
      "WordPress Development",
      "PSD to WordPress",
      "Genesis Framework for WordPress",
      "cPanel",
    ],
  },
  {
    number: "04",
    title: "SEO & Content",
    description: "Search visibility and content optimization",
    skills: [
      "Search Engine Optimization (SEO)",
      "SEO",
      "On-Page Optimization",
      "Off-Page SEO",
      "E-commerce SEO",
      "SEO Copywriting",
      "Web Content Writing",
    ],
  },
  {
    number: "05",
    title: "Currently Exploring",
    description: "Areas I am continuing to learn",
    skills: [
      "Agentic AI",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function OrbArtwork() {
  return (
    <div className="orb-stage" aria-label="Abstract geometric artwork">
      <div className="orb-grid" />
      <div className="orb-ring orb-ring-one" />
      <div className="orb-ring orb-ring-two" />
      <div className="orb-core">
        <div className="orb-highlight" />
      </div>
      <div className="orb-dot orb-dot-one" />
      <div className="orb-dot orb-dot-two" />
      <div className="orb-caption">
        <span className="status-dot" />
        <span>CURIOUS BY DESIGN</span>
      </div>
      <span className="orb-index">ML / 001</span>
    </div>
  );
}

function useRevealAnimation() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll<HTMLElement>(
      ".reveal-on-scroll",
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}

export default function Home() {
  const mainRef = useRevealAnimation();

  return (
    <main ref={mainRef}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="M.Semab home">
          M<span>.</span>Semab
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Selected work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
        </nav>

        <a className="header-contact" href="#contact">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            COMPUTER SCIENCE STUDENT · PAKISTAN
          </div>

          <h1>
            Building a
            <br />
            deeper kind of
            <br />
            <span>intelligence.</span>
          </h1>

          <p className="hero-description">
            I&apos;m M. Semab — a computer science student exploring
            Machine Learning and intelligent AI systems, while
            building practical web applications that solve real problems.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowIcon />
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/miansemab"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          <div className="hero-note">
            <span>01 / 03</span>
            <span>LEARNING THROUGH BUILDING</span>
          </div>
        </div>

        <div className="hero-art reveal-on-scroll">
          <div className="profile-frame">
            <div className="profile-image-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="profile-image"
                src="/images/m.semab.jpg"
                alt="M. Semab — Computer Science student"
                fetchPriority="high"
              />
            </div>
            <div className="profile-caption">
              <span className="status-dot" />
              <span>M. SEMAB · DEVELOPER</span>
            </div>
            <span className="profile-index">ML / WEB / DATA</span>
          </div>
          <div className="hero-orb-decoration">
            <OrbArtwork />
          </div>
        </div>

        <div className="hero-bottom">
          <span>BASED IN NAROWAL, PAKISTAN</span>
          <a href="#about">
            A little about me <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="intro-section page-shell" id="about">
        <div className="section-label reveal-on-scroll">
          <span>01</span> / ABOUT
        </div>
        <div className="intro-content reveal-on-scroll">
          <h2>
            Technical curiosity.
            <br />
            <span>Practical ambition.</span>
          </h2>
          <p>
            I&apos;m studying Computer Science at Virtual University of
            Pakistan and developing my skills through hands-on projects.
            My current direction is Machine Learning and intelligent AI
            systems, supported by a foundation in web development.
          </p>
          <p>
            I believe in showing what I build, being honest about what
            I&apos;m still learning, and improving one project at a time.
          </p>
        </div>
      </section>

      <section className="work-section page-shell" id="work">
        <div className="section-heading reveal-on-scroll">
          <div>
            <div className="section-label">
              <span>02</span> / SELECTED WORK
            </div>
            <h2>
              Built to <span>learn.</span>
            </h2>
          </div>
          <a
            className="text-link"
            href="https://github.com/miansemab"
            target="_blank"
            rel="noreferrer"
          >
            All repositories <ArrowIcon />
          </a>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className="project-row reveal-on-scroll"
              key={project.number}
            >
              <span className="project-number">{project.number}</span>

              <a
                className="project-image-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} project`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="project-image"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                />
              </a>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-stack">{project.stack}</span>
              </div>

              <a
                className="project-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>

        <p className="content-note reveal-on-scroll">
          Project descriptions are introductory summaries. Implementation
          details and results should be verified against each repository
          before publishing final case studies.
        </p>
      </section>

      <section className="skills-section page-shell" id="skills">
        <div className="section-label reveal-on-scroll">
          <span>03</span> / TOOLKIT
        </div>

        <div className="skills-layout">
          <div className="skills-intro reveal-on-scroll">
            <h2>
              Learning.
              <br />
              <span>Building.</span>
              <br />
              Repeating.
            </h2>
            <p>
              A growing toolkit across intelligent systems, web development,
              website design, and search optimization.
            </p>
          </div>

          <div className="skills-content">
            {skillGroups.map((group, index) => (
              <article
                className="skill-group reveal-on-scroll"
                key={group.number}
                style={{
                  transitionDelay: `${index * 90}ms`,
                }}
              >
                <div className="skill-group-heading">
                  <span className="skill-group-number">
                    {group.number}
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                  <span className="skill-group-arrow">↗</span>
                </div>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-item" key={skill}>
                      {skill}
                      <span aria-hidden="true">↗</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <p className="content-note reveal-on-scroll">
              This toolkit reflects my current learning and project
              direction, not a claim of professional mastery in every area.
            </p>
          </div>
        </div>
      </section>

      <section className="experience-section page-shell" id="experience">
        <div className="section-label reveal-on-scroll">
          <span>04</span> / EXPERIENCE & EDUCATION
        </div>

        <div className="experience-grid">
          <article className="experience-card reveal-on-scroll">
            <span className="experience-type">EXPERIENCE</span>
            <span className="experience-symbol">✳</span>
            <h3>Student Intern</h3>
            <p className="experience-organization">
              Pakistan Artificial Intelligence Lab (PAIL)
            </p>
            <p>
              Developing practical skills and exploring AI, Machine
              Learning, and technology projects in a learning environment.
            </p>
            <span className="experience-location">
              Narowal, Pakistan
            </span>
          </article>

          <article className="experience-card reveal-on-scroll">
            <span className="experience-type">EDUCATION</span>
            <span className="experience-symbol">↗</span>
            <h3>Computer Science</h3>
            <p className="experience-organization">
              Virtual University of Pakistan
            </p>
            <p>
              Undergraduate studies with a focus on building a foundation
              in computer science and software development.
            </p>
          </article>

          <article className="experience-card reveal-on-scroll">
            <span className="experience-type">SCHOOL EDUCATION</span>
            <span className="experience-symbol">✳</span>
            <h3>School Education</h3>
            <p className="experience-organization">
              Pakistan Foundation High School
            </p>
            <p>
              School education in Narowal, Pakistan.
            </p>
            <span className="experience-location">
              Narowal, Pakistan
            </span>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="page-shell contact-inner">
          <div className="section-label reveal-on-scroll">
            <span>05</span> / GET IN TOUCH
          </div>
          <h2 className="reveal-on-scroll">
            Have an idea?
            <br />
            <span>Let&apos;s make it useful.</span>
          </h2>
          <p className="reveal-on-scroll">
            Open to meaningful collaborations, project feedback, and
            opportunities to keep learning.
          </p>
          <div className="hero-actions reveal-on-scroll">
            <a
              className="button button-light"
              href="mailto:miansemab8073@gmail.com"
            >
              Send me an email <ArrowIcon />
            </a>
            <a
              className="button button-outline-light"
              href="https://www.linkedin.com/in/muhammad-semab-ilyas-9b6017409/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer page-shell">
        <a className="wordmark" href="#home" aria-label="M.Semab home">
          M<span>.</span>Semab
        </a>
        <span>Built with curiosity in Pakistan.</span>
        <a
          href="https://github.com/miansemab"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}
