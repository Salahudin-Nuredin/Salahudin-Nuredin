"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    title: "ProcuraFlow",
    href: "#",
    description:
      "Digital Public Procurement platform streamlining vendor registration, tender management, bid submission, and role-based access control.",
  },
  {
    title: "Task Management System",
    href: "#",
    description:
      "Productivity application featuring JWT authentication, task prioritization, deadlines, and team collaboration.",
  },
  {
    title: "Authentication API",
    href: "#",
    description:
      "Production-ready security module built with Spring Security, JWT authentication, and PostgreSQL.",
  },
  {
    title: "AI Resume Builder",
    href: "#",
    description:
      "Intelligent application helping users structure and craft optimized professional resumes.",
  },
  {
    title: "Personal Portfolio",
    href: "#",
    description:
      "Fully responsive editorial personal portfolio built using React and Tailwind CSS.",
  },
];

const stack = [
  {
    label: "Languages",
    items: "Java, JavaScript, TypeScript, Python, SQL, HTML, CSS",
  },
  {
    label: "Frontend",
    items: "React, Vite, Tailwind CSS, Shadcn UI",
  },
  {
    label: "Backend",
    items: "Spring Boot, Spring Security, REST APIs, JWT Authentication",
  },
  {
    label: "Database",
    items: "PostgreSQL",
  },
  {
    label: "Tools & Ecosystem",
    items: "Git, GitHub, Docker, IntelliJ IDEA, VS Code, Postman",
  },
  {
    label: "Currently Learning",
    items: "Kubernetes, AWS, Microservices, CI/CD, Redis, System Design",
  },
];

const contacts = [
  { label: "GitHub", href: "https://github.com/salahudin" },
  { label: "LinkedIn", href: "https://linkedin.com/in/salahudin" },
  { label: "Email", href: "mailto:salahudin@example.com" },
  { label: "Telegram", href: "https://t.me/salahudin" },
  { label: "Download Resume", href: "/resume.pdf" },
];

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  }

  if (!mounted) {
    return (
      <span className="text-sm text-neutral-500 dark:text-neutral-400">
        dark
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? "dark" : "light"}
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-sm font-normal text-neutral-500 dark:text-neutral-400">
      {children}
    </h2>
  );
}

function InlineLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-200"
    >
      {children}
    </a>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
        {/* Header */}
        <header className="mb-10 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-200 text-sm font-medium text-neutral-600 grayscale dark:bg-neutral-800 dark:text-neutral-300"
              aria-hidden
            >
              SN
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Salahudin Nuredin
              </h1>
              <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
                Computer Science Student • Full-Stack Developer • Open Source
                Contributor
              </p>
            </div>
          </div>
          <ThemeToggle />
        </header>

        {/* Intro */}
        <section className="space-y-4 text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
          <p>
            I build modern web applications with Java Spring Boot, React,
            PostgreSQL, and cloud-ready technologies. I&apos;m passionate about
            solving real-world problems through software, contributing to open
            source, and continuously improving as an engineer.
          </p>
          <p>
            I believe software should solve real problems. I&apos;m a Computer
            Science student from Ethiopia focused on backend engineering,
            scalable systems, and building software that creates meaningful
            impact.
          </p>
        </section>

        <div
          className="my-12 h-px w-8 bg-neutral-200 dark:bg-neutral-700"
          aria-hidden
        />

        {/* Currently */}
        <section className="mb-14">
          <SectionLabel>Currently</SectionLabel>
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
            <p>
              Building{" "}
              <InlineLink href="#">ProcuraFlow</InlineLink> — A Digital Public
              Procurement &amp; Tender Management System designed to increase
              transparency and accountability in public tender management. Built
              with Java Spring Boot, React, PostgreSQL, Docker, JWT, and
              Tailwind CSS.
            </p>
            <p>
              Focused on Backend Development (Spring Boot), System Design, Open
              Source, and AI-powered Applications.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-14">
          <SectionLabel>Projects</SectionLabel>
          <ul className="space-y-8">
            {projects.map((project) => (
              <li
                key={project.title}
                className="text-[15px] leading-relaxed text-neutral-500 dark:text-neutral-400"
              >
                <a
                  href={project.href}
                  className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-200"
                >
                  {project.title}
                </a>
                <span> — {project.description}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technical Stack */}
        <section className="mb-14">
          <SectionLabel>Technical Stack</SectionLabel>
          <div className="space-y-3 text-[15px] leading-relaxed">
            {stack.map((row) => (
              <p key={row.label}>
                <span className="text-neutral-500 dark:text-neutral-400">
                  {row.label}:
                </span>{" "}
                <span className="text-neutral-900 dark:text-neutral-100">
                  {row.items}
                </span>
              </p>
            ))}
          </div>
        </section>

        {/* Background */}
        <section className="mb-14">
          <SectionLabel>Background</SectionLabel>
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
            <p>
              Certifications include CS50 Introduction to Computer Science,
              freeCodeCamp Responsive Web Design, freeCodeCamp JavaScript
              Algorithms and Data Structures, and Ethio Coders Certificates.
            </p>
            <p>
              Moving from core full-stack foundations toward distributed
              systems, cloud architecture, and open-source contributions.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="mb-16">
          <SectionLabel>Contact</SectionLabel>
          <p className="text-[15px] leading-relaxed text-neutral-900 dark:text-neutral-100">
            {contacts.map((contact, index) => (
              <span key={contact.label}>
                <a
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    contact.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:decoration-neutral-600 dark:hover:decoration-neutral-200"
                >
                  {contact.label}
                </a>
                {index < contacts.length - 2 && ", "}
                {index === contacts.length - 2 && " or "}
              </span>
            ))}
          </p>
        </section>

        {/* Footer */}
        <footer className="border-t border-neutral-100 pt-8 dark:border-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} — Building software that solves real
            problems.
          </p>
        </footer>
      </main>
    </div>
  );
}
