"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "NextLine",
    href: "",
    description:
      "Recruitment and manpower agency management system for Ethiopia, East Africa, and GCC recruitment workflows. Built with React, TypeScript, Tailwind CSS, NestJS, Prisma, and PostgreSQL.",
  },
  {
    title: "EthiStat",
    href: "",
    description:
      "Python command-line tool for statistical analysis, built as my CS50P final project. It reads CSV data, calculates descriptive statistics, and generates a JSON income report, with tests covering the calculations and the data handling.",
  },
  {
    title: "ProcuraFlow",
    href: "https://public-procurement-system-101.vercel.app/",
    description:
      "Digital public procurement and tender management system, built to make procurement and tender workflows easier to handle consistently.",
  },
];

const skills = [
  {
    label: "Core",
    items: "Python, React, Node.js",
  },
  {
    label: "Also working with",
    items:
      "TypeScript, JavaScript, HTML, CSS, Tailwind CSS, NestJS, PostgreSQL, Prisma, Git & GitHub, Docker",
  },
  {
    label: "Currently exploring",
    items: "Data science and machine learning",
  },
];

const contacts = [
  { label: "GitHub", href: "https://github.com/Salahudin-Nuredin" },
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
      <span className="text-sm text-neutral-500 dark:text-charcoal-400">
        dark
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:text-charcoal-400 dark:hover:text-charcoal-100"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? "dark" : "light"}
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-sm font-normal text-neutral-500 dark:text-charcoal-400">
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
      <span className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 dark:text-charcoal-100 dark:decoration-charcoal-600">
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-charcoal-100 dark:decoration-charcoal-600 dark:hover:decoration-charcoal-200"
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
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-500 dark:bg-charcoal-950 dark:text-charcoal-100">
      <main className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        {/* Hero */}
        <Reveal>
          <header className="mb-12 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-lg font-medium text-neutral-700 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-charcoal-200"
              >
                S
              </span>
              <div>
                <h1 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-charcoal-100">
                  Salahudin Nuredin
                </h1>
                <p className="mt-0.5 text-sm text-neutral-500 dark:text-charcoal-400">
                  Information Systems Student | Software Developer
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>
        </Reveal>

        <Reveal>
          <section className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-charcoal-200">
            <p>
              Second-year Information Systems student at Ethiopian Public Service
              University, Ethiopia, and a software developer building web
              applications with Python, React, and Node.js.
            </p>
          </section>
        </Reveal>

        <div
          className="my-14 h-px w-8 bg-neutral-200 dark:bg-charcoal-700"
          aria-hidden
        />

        {/* About Me */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>About Me</SectionLabel>
            <div className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-charcoal-200">
              <p>
                I&apos;m studying Information Systems at Ethiopian Public Service
                University, and I work primarily as a software developer. Most of
                what I build starts with a workflow that is currently handled
                badly somewhere — recruitment paperwork, procurement records,
                statistical analysis — and ends with software that handles it
                properly.
              </p>
              <p>
                My core technologies are Python, React, and Node.js. Around them I
                work with TypeScript, Tailwind CSS, NestJS, Prisma, PostgreSQL,
                Git, and Docker, depending on what the project actually needs. I
                prefer reading the real requirements carefully over guessing, and
                I try to keep what I ship honest about what it does.
              </p>
              <p>
                Data science and machine learning are emerging interests of mine.
                I&apos;m studying them and experimenting with statistical tooling,
                but I don&apos;t present them as areas of established professional
                expertise.
              </p>
            </div>
          </section>
        </Reveal>

        {/* Technical Skills */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Technical Skills</SectionLabel>
            <div className="space-y-3.5 text-[15px] leading-[1.8]">
              {skills.map((row) => (
                <p key={row.label}>
                  <span className="text-neutral-500 dark:text-charcoal-400">
                    {row.label}:
                  </span>{" "}
                  <span className="text-neutral-900 dark:text-charcoal-100">
                    {row.items}
                  </span>
                </p>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Featured Projects */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Featured Projects</SectionLabel>
            <ul className="space-y-9">
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="text-[15px] leading-[1.8] text-neutral-500 dark:text-charcoal-400"
                >
                  <InlineLink href={project.href}>{project.title}</InlineLink>
                  <span> — {project.description}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Open Source */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Open Source</SectionLabel>
            <div className="space-y-5 text-[15px] leading-[1.8] text-neutral-800 dark:text-charcoal-200">
              <p>
                <InlineLink href="https://github.com/Eskolx-labs/stateskol">
                  Stateskol
                </InlineLink>{" "}
                is an open-source project that rebuilds statistics and machine
                learning in pure Python, maintained by the Eskolx Labs team. I
                contribute to it as an outside contributor through pull requests —
                I didn&apos;t start the project and don&apos;t own it.
              </p>
              <p>
                My contribution so far is the descriptive statistics work:{" "}
                <InlineLink href="https://github.com/Eskolx-labs/stateskol/pull/14">
                  a pull request
                </InlineLink>{" "}
                adding the mean, median, and mode implementations, with{" "}
                <span className="text-neutral-900 dark:text-charcoal-100">
                  focused tests
                </span>{" "}
                for ordinary and boundary cases, negative and decimal values, and
                input immutability, plus results cross-checked against NumPy. The
                shared input-contract and validation decisions for the module are
                still being agreed with the maintainers, so that part is in
                progress rather than settled.
              </p>
            </div>
          </section>
        </Reveal>

        {/* Contact */}
        <Reveal>
          <section className="mb-16">
            <SectionLabel>Contact</SectionLabel>
            <p className="text-[15px] leading-[1.8] text-neutral-900 dark:text-charcoal-100">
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
                    className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:decoration-charcoal-600 dark:hover:decoration-charcoal-200"
                  >
                    {contact.label}
                  </a>
                  {index < contacts.length - 2 && ", "}
                  {index === contacts.length - 2 && " or "}
                  {index === contacts.length - 1 && "."}
                </span>
              ))}
            </p>
          </section>
        </Reveal>

        {/* Footer */}
        <Reveal>
          <footer className="border-t border-neutral-100 pt-8 dark:border-charcoal-700">
            <p className="text-sm text-neutral-500 dark:text-charcoal-400">
              © {new Date().getFullYear()} — Salahudin Nuredin
            </p>
          </footer>
        </Reveal>
      </main>
    </div>
  );
}
