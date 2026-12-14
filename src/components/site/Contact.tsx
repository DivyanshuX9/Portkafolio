import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

import dataScientistResume from "../../assests/Divyanshu_DS_2026.pdf";
import sweResume from "../../assests/Divyanshu_SWE_RESUME.pdf";

type ResumeItem = {
  title: string;
  label: string;
  href: string;
  note: string;
  downloadName: string;
};

const resumeLinks: ResumeItem[] = [
  {
    title: "Data Science & Applied AI Resume",
    label: "DS Resume",
    href: dataScientistResume,
    note: "Data science & applied AI focused version",
    downloadName: "Divyanshu_Sharma_Data_Scientist_Resume.pdf",
  },
  {
    title: "Software Engineering Resume",
    label: "SWE Resume",
    href: sweResume,
    note: "Full-stack & systems engineering version",
    downloadName: "Divyanshu_Sharma_SWE_Resume.pdf",
  },
];

const socials = [
  { label: "Email", href: "mailto:divyanshu88999@gmail.com" },
  { label: "GitHub", href: "https://github.com/DivyanshuX9" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mr-divyanshu" },
  { label: "Schedule a meeting", href: "/schedule" },
  { label: "Projects", href: "/projects" },
];

export function Contact() {
  const [previewResume, setPreviewResume] = useState<ResumeItem | null>(null);

  useEffect(() => {
    if (!previewResume) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewResume(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewResume]);

  return (
    <section id="contact" className="border-t border-surface pt-16 pb-8">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow mb-12">[ Sec. 07 ] Get in touch</p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="font-display max-w-[18ch] text-4xl font-medium leading-none tracking-tight text-ink-deep md:text-7xl">
            Let's build something <span className="italic font-light opacity-70">meaningful.</span>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href="mailto:divyanshu88999@gmail.com"
            className="group mt-12 inline-block max-w-full break-words font-display text-[clamp(2rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-tighter text-ink-deep transition-opacity hover:opacity-60"
          >
            divyanshu88999@gmail.com
            <span
              aria-hidden
              className="ml-3 inline-block translate-y-[-0.15em] text-3xl opacity-60 transition-transform group-hover:translate-x-2 md:text-5xl"
            >
              ↗
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 grid gap-3 md:max-w-3xl md:grid-cols-2">
            <a
              href="/schedule"
              className="group flex flex-col justify-between rounded-2xl border border-ink-deep/20 bg-ink-deep p-5 text-background shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:col-span-2"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-85">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Meeting Scheduler
                </span>
                <span className="rounded-full border border-background/20 bg-background/10 px-2.5 py-0.5 text-[10px] font-mono font-medium">
                  Instant Cal.com Sync
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight">
                    Book a 1-on-1 Technical Session
                  </p>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed opacity-80">
                    Interactive calendar picker, timezone conversion, meeting passes, and direct
                    project discovery.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-deep transition-transform group-hover:translate-x-1">
                  Schedule now →
                </span>
              </div>
            </a>

            {resumeLinks.map((resume) => (
              <div
                key={resume.label}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/40 p-4 transition-colors hover:border-foreground/25 hover:bg-surface/70"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    Resume
                  </p>
                  <p className="mt-2 font-display text-xl font-medium tracking-tight text-ink-deep">
                    {resume.label}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{resume.note}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
                  <button
                    type="button"
                    onClick={() => setPreviewResume(resume)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ink-deep transition-all hover:border-foreground/40 hover:bg-surface active:scale-95"
                  >
                    <span>Preview</span>
                    <svg
                      className="size-3.5 opacity-75"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>

                  <a
                    href={resume.href}
                    download={resume.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink-deep px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-background transition-opacity hover:opacity-85 active:scale-95"
                  >
                    <span>Download</span>
                    <span aria-hidden>↓</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-ink-deep/15 pt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.22em]">
              {socials.map((s) => (
                <li key={s.label}>
                  {s.href.startsWith("/") ? (
                    <a href={s.href} className="transition-opacity hover:opacity-50">
                      {s.label}
                    </a>
                  ) : (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-opacity hover:opacity-50"
                    >
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-[11px] uppercase tracking-[0.22em] opacity-60">
              Based in India · Reply within 48h
            </p>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 text-[10px] uppercase tracking-[0.25em] opacity-40 md:flex-row md:items-end">
          <span>© 2026 Divyanshu Sharma · Built with intent</span>
          <span className="tabular-nums">Index 01 · V.01 · Dec 2026</span>
        </div>
      </div>

      {previewResume && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setPreviewResume(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewResume.title}
        >
          <div
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Resume Preview
                </p>
                <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">
                  {previewResume.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={previewResume.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface"
                >
                  <span>Open Tab</span>
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href={previewResume.href}
                  download={previewResume.downloadName}
                  className="inline-flex items-center gap-1 rounded-full bg-ink-deep px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-background transition-opacity hover:opacity-85"
                >
                  <span>Download</span>
                  <span aria-hidden>↓</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewResume(null)}
                  className="flex size-8 items-center justify-center rounded-full border border-border text-sm text-foreground transition-colors hover:bg-surface"
                  aria-label="Close resume preview"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="flex-1 bg-surface/30">
              <iframe
                src={`${previewResume.href}#view=FitH`}
                title={previewResume.title}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
