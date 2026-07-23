"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import avatar from "../5981142684883684645_119.jpg";

const projects = [
  {
    title: "Tourism Landing Page",
    href: "https://tourism-landing-page-ten.vercel.app/",
    description:
      "Clean, responsive landing page for promoting destinations and travel experiences.",
  },
  {
    title: "ProcuraFlow",
    href: "https://public-procurement-system-101.vercel.app/",
    description:
      "Digital Public Procurement platform streamlining vendor registration, tender management, bid submission, and role-based access control.",
  },
  {
    title: "Snake Game",
    href: "#",
    description:
      "Classic snake game implemented entirely in C++.",
  },
  {
    title: "Personal Portfolio",
    href: "https://portifolio-livid-zeta.vercel.app/",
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
  { label: "GitHub", href: "https://github.com/Salah7x-cod" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/salahudin-nuredin-a98b583ab",
  },
  { label: "Email", href: "mailto:Salahudin.al.ayubii63@gmail.com" },
  { label: "Telegram", href: "https://t.me/salahudin_al_hebeshi" },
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
  const isEmpty = !href || href === "#";

  if (isEmpty) {
    return (
      <span className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 dark:text-neutral-100 dark:decoration-neutral-600">
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-200"
    >
      {children}
    </a>
  );
}

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-500 dark:bg-neutral-950 dark:text-neutral-100">
      <main className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        {/* Header */}
        <Reveal>
          <header className="mb-12 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <Image
                src={avatar}
                alt="Salahudin Nuredin"
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-full object-cover grayscale"
                priority
              />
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
        </Reveal>

        {/* Intro */}
        <Reveal>
          <section className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-neutral-200">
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
        </Reveal>

        <div
          className="my-14 h-px w-8 bg-neutral-200 dark:bg-neutral-700"
          aria-hidden
        />

        {/* Currently */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Currently</SectionLabel>
            <div className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-neutral-200">
              <p>
                Building{" "}
                <InlineLink href="https://public-procurement-system-101.vercel.app/">
                  ProcuraFlow
                </InlineLink>{" "}
                — A Digital Public Procurement &amp; Tender Management System
                designed to increase transparency and accountability in public
                tender management. Built with Java Spring Boot, React,
                PostgreSQL, Docker, JWT, and Tailwind CSS.
              </p>
              <p>
                Focused on Backend Development (Spring Boot), System Design,
                Open Source, and AI-powered Applications.
              </p>
            </div>
          </section>
        </Reveal>

        {/* Projects */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Projects</SectionLabel>
            <ul className="space-y-9">
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="text-[15px] leading-[1.8] text-neutral-500 dark:text-neutral-400"
                >
                  {project.href && project.href !== "#" ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-200"
                    >
                      {project.title}
                    </a>
                  ) : (
                    <span className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 dark:text-neutral-100 dark:decoration-neutral-600">
                      {project.title}
                    </span>
                  )}
                  <span> — {project.description}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Technical Stack */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Technical Stack</SectionLabel>
            <div className="space-y-3.5 text-[15px] leading-[1.8]">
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
        </Reveal>

        {/* Background */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Background</SectionLabel>
            <div className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-neutral-200">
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
        </Reveal>

        {/* Contact */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Contact</SectionLabel>
            <p className="text-[15px] leading-[1.8] text-neutral-900 dark:text-neutral-100">
              {contacts.map((contact, index) => (
                <span key={contact.label}>
                  <a
                    href={contact.href}
                    target={
                      contact.href.startsWith("http") ? "_blank" : undefined
                    }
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
        </Reveal>

        {/* Footer */}
        <Reveal>
          <footer className="border-t border-neutral-100 pt-8 dark:border-neutral-800">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              © {new Date().getFullYear()} — Building software that solves real
              problems.
            </p>
          </footer>
        </Reveal>
      </main>
    </div>
  );
}
