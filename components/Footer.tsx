"use client";

import React, { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Phone,
  Copy,
  Check,
  ArrowUp,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { SectionReveal, Magnetic } from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

const WA_NUMBER = "628577111166079";
const EMAIL = "nabilrobbani6@gmail.com";

interface FormValues {
  name: string;
  email: string;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  name?: boolean;
  email?: boolean;
  message?: boolean;
}

export default function Footer() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [handoffReady, setHandoffReady] = useState<FormValues | null>(null);

  const errorText = {
    name:
      lang === "id"
        ? "Masukkan nama minimal 2 karakter."
        : "Please enter at least 2 characters.",
    email:
      lang === "id"
        ? "Masukkan alamat email yang valid."
        : "Please enter a valid email address.",
    message:
      lang === "id"
        ? "Tulis pesan minimal 10 karakter."
        : "Please write at least 10 characters.",
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  };

  const validate = (values: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = true;
    if (values.message.trim().length < 10) next.message = true;
    return next;
  };

  const handleCompose = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.website.trim().length > 0) return;

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setHandoffReady(null);
      return;
    }

    setErrors({});
    setHandoffReady({ ...form });
  };

  const mailtoHref = handoffReady
    ? `mailto:${EMAIL}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${handoffReady.name.trim()}`
      )}&body=${encodeURIComponent(
        `Name: ${handoffReady.name.trim()}\nEmail: ${handoffReady.email.trim()}\n\n${handoffReady.message.trim()}`
      )}`
    : `mailto:${EMAIL}`;

  const whatsappHref = handoffReady
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        `Halo Nabil, saya ${handoffReady.name.trim()} (${handoffReady.email.trim()}).\n\n${handoffReady.message.trim()}`
      )}`
    : `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.footer.waMessage)}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/92 pt-20 pb-28 backdrop-blur-[2px] sm:pt-28 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Cols: Editorial Contact Channels */}
          <div className="lg:col-span-5">
            <SectionReveal>
              <span className="studio-index">07 / {t.footer.eyebrow}</span>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-[var(--fg)]">
                {t.footer.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.footer.titleGradient}
                </span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--fg-muted)] sm:text-base">
                {t.footer.subtitle}
              </p>

              {/* Direct Channels */}
              <div className="mt-8 space-y-2.5">
                <div className="studio-surface flex items-center justify-between gap-2 rounded-lg px-4 py-3">
                  <a
                    id="contact-email"
                    href={`mailto:${EMAIL}`}
                    className="flex min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[var(--fg)] hover:text-[var(--accent)]"
                  >
                    <Mail size={16} aria-hidden="true" className="shrink-0 text-[var(--accent)]" />
                    <span className="truncate">{EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    {copied ? (
                      <>
                        <Check size={12} aria-hidden="true" className="text-[var(--accent)]" />
                        <span>{lang === "id" ? "Tersalin" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>{lang === "id" ? "Salin" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  id="contact-phone"
                  href="tel:+628577111166079"
                  className="studio-surface flex min-h-[48px] items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Phone size={16} aria-hidden="true" className="shrink-0 text-[var(--accent)]" />
                  <span>0857-7111-66079</span>
                </a>

                <a
                  id="contact-whatsapp"
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                    t.footer.waMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-surface flex min-h-[48px] items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span>{t.footer.chatWhatsapp}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="text-[var(--accent)]" />
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex items-center gap-2">
                {[
                  { href: "https://github.com/nabilrobbani84-debug", label: "GitHub", Icon: Github },
                  { href: "https://linkedin.com/in/nabilrobbani", label: "LinkedIn", Icon: Linkedin },
                  { href: "https://www.instagram.com/bilrbn/", label: "Instagram", Icon: Instagram },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Right 7 Cols: Honest Validated Message Composer */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.08}>
              <div className="studio-surface rounded-xl p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <h3 className="text-base font-bold text-[var(--fg)] sm:text-lg">
                    {lang === "id" ? "Siapkan Pesan Langsung" : "Draft a Direct Message"}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)]">
                    {lang === "id" ? "Via Email / WhatsApp" : "Email / WhatsApp handoff"}
                  </span>
                </div>

                {handoffReady ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 space-y-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
                      <Check size={16} aria-hidden="true" className="text-[var(--accent)]" />
                      <span>
                        {lang === "id"
                          ? "Pesan siap dikirim melalui aplikasi pilihan Anda."
                          : "Your message is validated and ready to send."}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                      {lang === "id"
                        ? "Portofolio ini tidak menyimpan data formulir di server pihak ketiga. Pilih kanal di bawah untuk membuka pesan yang sudah terisi otomatis:"
                        : "This static portfolio does not proxy messages through a third-party tracker. Choose a channel below to open your pre-filled message directly:"}
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>{lang === "id" ? "Kirim via Email" : "Open in Email Client"}</span>
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--fg)] hover:border-[var(--fg)]"
                      >
                        <span>{lang === "id" ? "Lanjut di WhatsApp" : "Continue on WhatsApp"}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setHandoffReady(null)}
                        className="inline-flex min-h-[42px] items-center px-3 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      >
                        {lang === "id" ? "Edit pesan" : "Edit message"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleCompose} noValidate className="mt-6 space-y-4">
                    {/* Honeypot */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[var(--fg)]"
                        >
                          {lang === "id" ? "Nama" : "Name"}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder={lang === "id" ? "Nama Anda" : "Your Name"}
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-err" : undefined}
                          className="w-full min-h-[44px] rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)]"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-err"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            <AlertCircle size={12} aria-hidden="true" />
                            <span>{errorText.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email-field"
                          className="mb-1.5 block text-xs font-medium text-[var(--fg)]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email-field"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="email@example.com"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-err" : undefined}
                          className="w-full min-h-[44px] rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)]"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-err"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                          >
                            <AlertCircle size={12} aria-hidden="true" />
                            <span>{errorText.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[var(--fg)]"
                      >
                        {lang === "id" ? "Pesan" : "Message"}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        placeholder={
                          lang === "id"
                            ? "Ceritakan proyek, peran, atau jadwal yang sedang direncanakan..."
                            : "Share project scope, role details, or expected timeline..."
                        }
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-msg-err" : undefined}
                        className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:border-[var(--accent)] resize-y"
                      />
                      {errors.message && (
                        <p
                          id="contact-msg-err"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          <span>{errorText.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <Magnetic>
                        <button
                          type="submit"
                          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--fg)] px-5 py-2.5 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                        >
                          {lang === "id" ? "Siapkan Pengiriman" : "Prepare Message"}
                        </button>
                      </Magnetic>
                      <span className="text-[11px] text-[var(--fg-faint)]">
                        {lang === "id"
                          ? "Terhubung langsung ke Email & WhatsApp tanpa server perantara."
                          : "Connects directly via Email or WhatsApp with zero fake alerts."}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* Minimal Refined Colophon */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[var(--border)] pt-7 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Nabil Robbani. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#about" className="editorial-link hover:text-[var(--fg)]">
              {t.nav.about}
            </a>
            <a href="#skills" className="editorial-link hover:text-[var(--fg)]">
              {t.nav.skills}
            </a>
            <a href="#projects" className="editorial-link hover:text-[var(--fg)]">
              {t.nav.projects}
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:border-[var(--border-strong)]"
            >
              <span>Top</span>
              <ArrowUp size={12} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
