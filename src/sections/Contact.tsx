import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Button } from "../components/Button";
import { Reveal } from "../components/Reveal";
import { BrandIcon } from "../components/BrandIcon";
import { profile } from "../data/profile";
import { getSocial } from "../data/socials";
import { externalLinkProps, hasLink } from "../lib/links";
import type { SocialPlatform } from "../data/types";

const contactPlatforms: SocialPlatform[] = ["github", "linkedin", "telegram"];

export function Contact() {
  const hasEmail = hasLink(profile.email);

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="contact-title">
      <div className="speed-lines pointer-events-none absolute left-1/2 top-1/3 size-[140vmax] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-soft">
            <span className="rounded-md bg-violet/20 px-2 py-0.5 ring-1 ring-violet/40">08</span>
            <span className="font-sans text-sm normal-case tracking-[0.3em] text-blue-soft">連絡</span>
            <span className="h-px w-8 bg-gradient-to-r from-violet to-transparent" />
            <span className="text-muted">Contact</span>
          </p>
          <h2 id="contact-title" className="mt-6 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[1] tracking-tight">
            Let's make
            <br />
            something <span className="text-gradient">together.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            I'm open to internships, junior frontend roles, student projects and creative collaborations. If you'd like to
            work together or just say hi, I'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-4 md:grid-cols-[1.2fr_1fr]">
          <div className="panel relative flex flex-col justify-between gap-8 overflow-hidden p-8 md:p-10">
            <div className="absolute -right-20 -top-20 size-72 rounded-full bg-violet/35 blur-3xl" />
            <div className="relative">
              <Mail className="size-6 text-sakura" aria-hidden="true" />
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-blue-soft">Email</p>
              {hasEmail ? (
                <a href={`mailto:${profile.email}`} className="mt-1 block break-all font-display text-2xl hover:text-violet-soft md:text-3xl">
                  {profile.email}
                </a>
              ) : (
                <p className="mt-1 font-display text-2xl text-white/50 md:text-3xl">Email coming soon</p>
              )}
              <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                <MapPin className="size-4" aria-hidden="true" /> {profile.location}
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <Button href={hasEmail ? `mailto:${profile.email}` : "#find-me"}>
                Let's Connect
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              {hasLink(profile.resumeUrl) && (
                <Button href={profile.resumeUrl} variant="ghost" external>
                  Download CV
                </Button>
              )}
            </div>
          </div>

          <ul className="grid gap-4">
            {contactPlatforms.map((p) => {
              const s = getSocial(p);
              if (!s) return null;
              const linked = hasLink(s.url);
              const inner = (
                <>
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${
                      linked ? "bg-gradient-to-br from-violet to-blue text-white [--icon-cutout:#6d28d9]" : "bg-white/10 text-white/40 [--icon-cutout:var(--color-night)]"
                    }`}
                  >
                    <BrandIcon platform={p} className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold">{s.label}</span>
                    <span className="block text-sm text-muted">{linked ? s.handle || "View profile" : "Link coming soon"}</span>
                  </span>
                  {linked && <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />}
                </>
              );
              const cls = "panel group flex items-center gap-4 p-5";
              return (
                <li key={p}>
                  {linked ? (
                    <a href={s.url} {...externalLinkProps} className={`${cls} panel-hover`}>
                      {inner}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
