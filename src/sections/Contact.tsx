import { useId, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { BrandIcon } from "../components/BrandIcon";
import { profile } from "../data/profile";
import { getSocial } from "../data/socials";
import { externalLinkProps, hasLink } from "../lib/links";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";
import type { L } from "../i18n/types";
import type { SocialPlatform } from "../data/types";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, L>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Pure validation - also used by the docs' test cases. */
export function validate(values: Record<Field, string>): Errors {
  const c = ui.sections.contact;
  const e: Errors = {};
  if (!values.name.trim()) e.name = c.errRequired;
  if (!values.email.trim()) e.email = c.errRequired;
  else if (!EMAIL_RE.test(values.email.trim())) e.email = c.errEmail;
  const msg = values.message.trim();
  if (!msg) e.message = c.errRequired;
  else if (msg.length < 10) e.message = c.errShort;
  else if (msg.length > 1000) e.message = c.errLong;
  return e;
}

export function Contact() {
  const { lang, t } = useLang();
  const c = ui.sections.contact;
  const [pre, hl, post] = c.title[lang];
  const hasEmail = hasLink(profile.email);

  const links: { platform: SocialPlatform; label: string; handle: string; url: string }[] = [
    { platform: "github", label: "GitHub", handle: getSocial("github")?.handle ?? "", url: getSocial("github")?.url ?? "" },
    { platform: "linkedin", label: "LinkedIn", handle: getSocial("linkedin")?.handle ?? "", url: getSocial("linkedin")?.url ?? "" },
    { platform: "telegram", label: "Telegram", handle: profile.telegramContact.handle, url: profile.telegramContact.url },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36" aria-labelledby="contact-title">
      <div className="speed-lines pointer-events-none absolute left-1/2 top-1/3 size-[140vmax] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-beige">
            <span className="rounded-md bg-caramel/20 px-2 py-0.5 ring-1 ring-caramel/40">10</span>
            <span className="font-sans text-sm normal-case tracking-[0.3em] text-sand" lang="ja" aria-hidden="true">連絡</span>
            <span className="h-px w-8 bg-gradient-to-r from-caramel to-transparent" />
            <span className="text-muted">{t(c.eyebrow)}</span>
          </p>
          <h2 id="contact-title" className="mt-6 max-w-4xl font-display text-[clamp(1.9rem,7.6vw,5.2rem)] leading-[1.1] [overflow-wrap:break-word] tracking-tight">
            {pre}
            <span className="text-gradient">{hl}</span>
            {post}
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{t(c.intro)}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-4 md:grid-cols-[1.25fr_1fr]">
          <ContactForm hasEmail={hasEmail} />

          <div className="grid content-start gap-4">
            {hasEmail && (
              <a href={`mailto:${profile.email}`} className="panel panel-hover group flex items-center gap-4 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-caramel to-bronze">
                  <Mail className="size-5 text-ink" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{t(c.emailCard)}</span>
                  <span className="block break-all font-bold">{profile.email}</span>
                </span>
              </a>
            )}
            <div className="panel flex items-center gap-4 p-5">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10">
                <MapPin className="size-5 text-gold" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-muted">{t(c.location)}</span>
                <span className="block font-bold">{t(profile.location)}</span>
              </span>
            </div>

            <ul className="grid gap-4">
              {links.map((l) => {
                const linked = hasLink(l.url);
                const inner = (
                  <>
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${
                        linked ? "bg-gradient-to-br from-caramel to-bronze text-white [--icon-cutout:#8a5a3b]" : "bg-white/10 text-ink/40 [--icon-cutout:var(--color-night)]"
                      }`}
                    >
                      <BrandIcon platform={l.platform} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{l.label}</span>
                      <span className="block truncate text-sm text-muted">{linked ? l.handle : t(ui.common.linkComingSoon)}</span>
                    </span>
                    {linked && <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true" />}
                  </>
                );
                const cls = "panel group flex items-center gap-4 p-5";
                return (
                  <li key={l.platform}>
                    {linked ? (
                      <a href={l.url} {...externalLinkProps} className={`${cls} panel-hover`}>
                        {inner}
                        <span className="sr-only">{t(ui.common.newTab)}</span>
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <aside className="panel p-6" aria-labelledby="privacy-title">
              <h3 id="privacy-title" className="flex items-center gap-2 font-display text-lg">
                <ShieldCheck className="size-5 text-gold" aria-hidden="true" /> {t(c.privacyTitle)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(c.privacy)}</p>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactForm({ hasEmail }: { hasEmail: boolean }) {
  const { t } = useLang();
  const c = ui.sections.contact;
  const uid = useId();
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "noEmail">("idle");
  const [submitted, setSubmitted] = useState(false);

  /** Show errors only for fields the visitor has already reached (review finding #6). */
  const errorsFor = (v: Record<Field, string>, seen: Partial<Record<Field, boolean>>): Errors => {
    const all = validate(v);
    return Object.fromEntries(Object.entries(all).filter(([k]) => seen[k as Field])) as Errors;
  };
  const blur = (f: Field) => {
    const seen = { ...touched, [f]: true };
    setTouched(seen);
    setErrors(errorsFor(values, seen));
  };

  const update = (f: Field, v: string) => {
    const next = { ...values, [f]: v };
    setValues(next);
    if (touched[f]) setErrors(errorsFor(next, touched));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true });
    setSubmitted(true);
    if (Object.keys(errs).length > 0) {
      const first = (["name", "email", "message"] as Field[]).find((f) => errs[f]);
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!hasEmail) {
      setStatus("noEmail");
      return;
    }
    const subject = encodeURIComponent(`Portfolio - ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n- ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  const fieldCls = (f: Field) =>
    `mt-2 w-full rounded-xl border bg-night/60 px-4 py-3 text-base text-ink placeholder:text-muted/60 outline-none transition focus:border-caramel focus:ring-2 focus:ring-caramel/40 ${
      errors[f] ? "border-gold" : "border-line"
    }`;

  const renderError = (f: Field) =>
    errors[f] ? (
      <p id={`${uid}-${f}-err`} className="mt-1.5 text-sm text-gold" role={submitted ? "alert" : undefined}>
        {t(errors[f]!)}
      </p>
    ) : null;

  return (
    <div className="panel relative overflow-hidden p-7 md:p-9">
      <div className="absolute -right-20 -top-20 size-72 rounded-full bg-caramel/30 blur-3xl" />
      <h3 className="relative flex items-center gap-2 font-display text-2xl">
        <Mail className="size-6 text-gold" aria-hidden="true" /> {t(c.formTitle)}
      </h3>

      <form className="relative mt-6 space-y-5" noValidate onSubmit={onSubmit}>
        {(["name", "email"] as Field[]).map((f) => (
          <div key={f}>
            <label htmlFor={`${uid}-${f}`} className="text-sm font-bold">
              {t(f === "name" ? c.name : c.email)} <span className="text-gold" aria-hidden="true">*</span>
            </label>
            <input
              id={`${uid}-${f}`}
              name={f}
              type={f === "email" ? "email" : "text"}
              autoComplete={f === "email" ? "email" : "name"}
              inputMode={f === "email" ? "email" : undefined}
              maxLength={f === "email" ? 120 : 80}
              placeholder={f === "email" ? "name@mail.com" : t(c.namePh)}
              value={values[f]}
              onChange={(e) => update(f, e.target.value)}
              onBlur={() => blur(f)}
              aria-invalid={Boolean(errors[f])}
              aria-describedby={errors[f] ? `${uid}-${f}-err` : undefined}
              aria-required="true"
              className={fieldCls(f)}
            />
            {renderError(f)}
          </div>
        ))}

        <div>
          <label htmlFor={`${uid}-message`} className="text-sm font-bold">
            {t(c.message)} <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={5}
            placeholder={t(c.messagePh)}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={`${uid}-message-count${errors.message ? ` ${uid}-message-err` : ""}`}
            aria-required="true"
            className={`${fieldCls("message")} resize-y`}
          />
          <div className="flex items-start justify-between gap-3">
            {renderError("message") ?? <span />}
            <span id={`${uid}-message-count`} className="mt-1.5 shrink-0 font-mono text-xs text-muted">
              {values.message.trim().length}/1000
            </span>
          </div>
        </div>

        <button type="submit" className="btn-primary group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white sm:w-auto">
          <span className="relative z-10 inline-flex items-center gap-2">
            {t(c.send)}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>
        <p className="text-xs text-muted">{t(c.sendHint)}</p>

        <div aria-live="polite">
          {status === "sent" && (
            <p className="flex items-start gap-2 rounded-xl border border-caramel/40 bg-caramel/10 p-3 text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {t(c.success)} <a href={`mailto:${profile.email}`} className="font-bold text-beige underline">{profile.email}</a>
              </span>
            </p>
          )}
          {status === "noEmail" && (
            <p className="flex items-start gap-2 rounded-xl border border-bronze/40 bg-bronze/10 p-3 text-sm">
              <Info className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" />
              <span>{t(c.noEmail)}</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
