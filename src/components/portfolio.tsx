"use client";

import Image from "next/image";
import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { copy, stack } from "@/data/copy";
import { profile, projects, type Lang, type Project } from "@/data/projects";
import { Reveal } from "./reveal";

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path
        d="M5 11 11 5M6 5h5v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Headline({ text }: { text: string }) {
  const words = text.split(" ");
  const painted = words.length - 2;
  return (
    <h1
      key={text}
      aria-label={text}
      className="mt-5 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-tight text-white sm:text-7xl"
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="word">
            <span
              style={{ "--d": `${150 + i * 70}ms` } as CSSProperties}
              className={i >= painted ? "paint-text" : undefined}
            >
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}

function LangSwitch({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex rounded-full border border-line p-0.5 font-mono text-xs"
    >
      {(["en", "es"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === l ? "bg-white text-ink" : "text-zinc-400 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function ProjectCard({
  p,
  lang,
  large,
  index,
  delay,
}: {
  p: Project;
  lang: Lang;
  large?: boolean;
  index: number;
  delay: number;
}) {
  const t = copy[lang];
  return (
    <Reveal
      as="article"
      fx={p.slug}
      delay={delay}
      className={large ? "md:col-span-2" : undefined}
      bodyClassName="group/card flex h-full flex-col rounded-2xl bg-ink/60 p-3 ring-1 ring-white/5 sm:p-4"
    >
      <a
        href={p.live}
        target="_blank"
        rel="noreferrer"
        aria-label={`${p.name} · ${t.live}`}
        className="frame relative block overflow-hidden rounded-xl border border-line bg-panel"
      >
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-zinc-700" />
          <span className="size-2 rounded-full bg-zinc-700" />
          <span className="size-2 rounded-full bg-zinc-700" />
          <span className="ml-2 truncate font-mono text-[11px] text-zinc-500">
            {p.live.replace("https://", "")}
          </span>
        </div>
        <Reveal variant="canvas" delay={delay + 450} className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={p.image}
            alt={`${p.name}: ${p.kind[lang]}`}
            fill
            priority={index < 2}
            sizes={large ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover object-top group-hover/card:scale-[1.03]"
          />
        </Reveal>
      </a>
      <div className="mt-4">
        <p className="flex items-baseline justify-between gap-3 font-mono text-xs">
          <span className="whitespace-nowrap text-accent/80">
            Nº {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-right text-zinc-400">{p.kind[lang]}</span>
        </p>
        <h3 className="mt-1 text-lg font-medium tracking-tight text-white">{p.name}</h3>
      </div>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-zinc-300">{p.summary[lang]}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li
            key={s}
            className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-zinc-400"
          >
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-5 text-sm">
        <a
          href={p.live}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1 font-medium text-accent"
        >
          {t.live} <Arrow />
        </a>
        {p.code && (
          <a
            href={p.code}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white"
          >
            {t.code} <Arrow />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export function Portfolio() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    const initial: Lang =
      saved === "es" || saved === "en"
        ? saved
        : navigator.language.toLowerCase().startsWith("es")
          ? "es"
          : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the browser after mount
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
  };

  const t = copy[lang];
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const contacts = [
    profile.email && { label: "Email", href: `mailto:${profile.email}`, text: profile.email },
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin, text: "LinkedIn" },
    { label: "GitHub", href: profile.github, text: "github.com/facshot" },
    { label: "Instagram", href: profile.instagram, text: "@fatech.ar" },
  ].filter(Boolean) as { label: string; href: string; text: string }[];

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="sticky top-0 z-10 -mx-5 flex items-center justify-between border-b border-white/10 bg-ink/70 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
        <a href="#top" className="font-medium tracking-tight text-white">
          Facundo Amado
        </a>
        <nav className="flex items-center gap-5 text-sm text-zinc-400">
          <a href="#work" className="hidden hover:text-white sm:inline">
            {t.nav.work}
          </a>
          <a href="#about" className="hidden hover:text-white sm:inline">
            {t.nav.about}
          </a>
          <a href="#contact" className="hidden hover:text-white sm:inline">
            {t.nav.contact}
          </a>
          <LangSwitch lang={lang} setLang={setLang} />
        </nav>
      </header>

      <main id="top">
        <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-20">
          <Reveal as="p" className="font-mono text-sm text-zinc-300">
            {t.role} · {profile.location}
          </Reveal>
          <Headline text={t.headline} />
          <Reveal
            as="p"
            delay={500}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-zinc-300"
          >
            {t.intro}
          </Reveal>
          <Reveal delay={650} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90"
            >
              {t.seeWork}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 bg-ink/40 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50"
            >
              {t.contactMe}
            </a>
          </Reveal>
          <Reveal
            as="p"
            delay={800}
            className="mt-10 inline-flex items-center gap-2 self-start text-sm text-zinc-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {t.status}
          </Reveal>
        </section>

        <section id="work" className="scroll-mt-20 border-t border-white/10 py-16 sm:py-24">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.workTitle}
            </h2>
            <p className="font-mono text-xs text-zinc-400">{t.workNote}</p>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3">
            {featured.map((p, i) => (
              <ProjectCard
                key={p.slug}
                p={p}
                lang={lang}
                large={i === 0}
                index={i}
                delay={i === 0 ? 0 : (i - 1) * 120}
              />
            ))}
            {rest.map((p, i) => (
              <ProjectCard
                key={p.slug}
                p={p}
                lang={lang}
                index={i + featured.length}
                delay={(i % 3) * 120}
              />
            ))}
          </div>
        </section>

        <section
          id="about"
          className="grid scroll-mt-20 gap-10 border-t border-white/10 py-16 sm:py-24 md:grid-cols-3"
        >
          <Reveal as="h2" className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t.aboutTitle}
          </Reveal>
          <div className="space-y-4 rounded-2xl bg-ink/55 p-6 text-zinc-200 ring-1 ring-white/5 sm:p-8 md:col-span-2">
            {t.about.map((para, i) => (
              <Reveal as="p" key={para} delay={i * 120} className="max-w-prose leading-relaxed">
                {para}
              </Reveal>
            ))}
            <Reveal delay={360}>
              <h3 className="pt-6 font-mono text-xs tracking-wide text-zinc-400 uppercase">
                {t.stackTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/15 bg-ink/40 px-3 py-1 text-sm text-zinc-200"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-white/10 py-20 sm:py-32">
          <Reveal as="h2" className="text-5xl font-semibold tracking-tight sm:text-7xl">
            <span className="paint-text">{t.contactTitle}</span>
          </Reveal>
          <Reveal as="p" delay={150} className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-300">
            {t.contactText}
          </Reveal>
          <Reveal
            as="ul"
            delay={300}
            className="mt-8 divide-y divide-white/10 rounded-2xl bg-ink/55 px-5 ring-1 ring-white/5"
          >
            {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 transition-colors hover:text-accent"
                >
                  <span className="font-mono text-xs tracking-wide text-zinc-400 uppercase">
                    {c.label}
                  </span>
                  <span className="inline-flex items-center gap-2 text-white group-hover:text-accent">
                    {c.text} <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-2 border-t border-white/10 py-8 font-mono text-xs text-zinc-400">
        <span>© 2026 Facundo Amado</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  );
}
