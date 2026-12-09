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
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import {
  DirectionalReveal,
  DividerReveal,
  FadeUpReveal,
  Magnetic,
  MaskReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionPrimitives";
import { useLanguage } from "./LanguageProvider";

const WA_NUMBER = "6285777659082";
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      next.email = true;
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
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/90 pt-14 pb-[calc(6.75rem+env(safe-area-inset-bottom))] backdrop-blur-[2px] sm:pt-20 md:pb-12 lg:pt-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Contact Headline + iOS Inset Grouped Channels */}
          <div className="lg:col-span-5">
            <FadeUpReveal distance={14}>
              <span className="apple-eyebrow">07 · {t.footer.eyebrow}</span>
            </FadeUpReveal>

            <MaskReveal delay={0.05} duration={0.82} className="mt-2.5">
              <h2 className="apple-section-title">
                {t.footer.titlePrefix}{" "}
                <span className="studio-serif font-normal text-[var(--accent)]">
                  {t.footer.titleGradient}
                </span>
              </h2>
            </MaskReveal>

            <FadeUpReveal delay={0.1} distance={14}>
              <p className="apple-body mt-3.5">{t.footer.subtitle}</p>
            </FadeUpReveal>

            {/* iOS Inset Grouped Contact Card */}
            <FadeUpReveal delay={0.14} distance={14} className="mt-6">
              <div className="apple-card divide-y divide-[var(--border)] overflow-hidden rounded-[22px]">
                {/* Email Row */}
                <div className="flex min-h-[60px] items-center justify-between gap-2.5 px-4 py-3">
                  <a
                    id="contact-email"
                    href={`mailto:${EMAIL}`}
                    className="group flex min-w-0 flex-1 items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium text-[var(--fg-faint)]">
                        Email
                      </span>
                      <span className="block truncate text-[14px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                        {EMAIL}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1 text-xs font-semibold text-[var(--fg)] transition-all hover:border-[var(--border-strong)] active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check
                          size={13}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="text-[var(--accent)]"
                        />
                        <span>{lang === "id" ? "Tersalin" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={1.85} aria-hidden="true" />
                        <span>{lang === "id" ? "Salin" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <a
                  id="contact-phone"
                  href="tel:+6285777659082"
                  className="group flex min-h-[60px] items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[var(--surface-raised)]/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Phone size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-medium text-[var(--fg-faint)]">
                        {lang === "id" ? "Telepon" : "Phone"}
                      </span>
                      <span className="block text-[14px] font-semibold text-[var(--fg)] tabular-nums">
                        0857-7765-9082
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    size={16}
                    strokeWidth={1.85}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--fg-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                  />
                </a>

                {/* WhatsApp Row */}
                <a
                  id="contact-whatsapp"
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                    t.footer.waMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[60px] items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[var(--surface-raised)]/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[var(--success-soft)] text-[var(--success)]">
                      <MessageCircle size={17} strokeWidth={1.85} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-medium text-[var(--fg-faint)]">
                        WhatsApp
                      </span>
                      <span className="block text-[14px] font-semibold text-[var(--fg)]">
                        {t.footer.chatWhatsapp}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </FadeUpReveal>

            {/* Circular Social Targets */}
            <StaggerContainer
              speed="tight"
              delayChildren={0.18}
              viewport="tall"
              className="mt-5 flex items-center gap-2.5"
            >
              {[
                {
                  href: "https://github.com/nabilrobbani84-debug",
                  label: "GitHub",
                  Icon: Github,
                },
                {
                  href: "https://linkedin.com/in/nabilrobbani",
                  label: "LinkedIn",
                  Icon: Linkedin,
                },
                {
                  href: "https://www.instagram.com/bilrbn/",
                  label: "Instagram",
                  Icon: Instagram,
                },
              ].map(({ href, label, Icon }) => (
                <StaggerItem key={label} variant="scale">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="apple-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] active:scale-95"
                  >
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Right 7 Cols: Apple-Refined Message Composer */}
          <div className="lg:col-span-7">
            <DirectionalReveal
              direction="right"
              distance={20}
              delay={0.08}
              viewport="tall"
            >
              <div className="apple-card rounded-[26px] p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <h3 className="apple-card-title">
                    {lang === "id"
                      ? "Siapkan Pesan Langsung"
                      : "Draft a Direct Message"}
                  </h3>
                  <span className="apple-chip text-[11px]">
                    {lang === "id"
                      ? "Via Email / WhatsApp"
                      : "Email / WhatsApp handoff"}
                  </span>
                </div>

                {handoffReady ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 space-y-4 rounded-[20px] border border-[var(--accent)]/25 bg-[var(--accent-soft)]/45 p-5"
                  >
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--fg)]">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                        <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                      </span>
                      <span>
                        {lang === "id"
                          ? "Pesan siap dikirim melalui aplikasi pilihan Anda."
                          : "Your message is validated and ready to send."}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
                      {lang === "id"
                        ? "Portofolio ini tidak menyimpan data formulir di server pihak ketiga. Pilih kanal di bawah untuk membuka pesan yang sudah terisi otomatis:"
                        : "This static portfolio does not proxy messages through a third-party tracker. Choose a channel below to open your pre-filled message directly:"}
                    </p>
                    <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] active:scale-95"
                      >
                        <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                        <span>
                          {lang === "id"
                            ? "Kirim via Email"
                            : "Open in Email Client"}
                        </span>
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-[13px] font-semibold text-[var(--fg)] transition-colors hover:border-[var(--fg)] active:scale-95"
                      >
                        <span>
                          {lang === "id"
                            ? "Lanjut di WhatsApp"
                            : "Continue on WhatsApp"}
                        </span>
                        <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setHandoffReady(null)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[13px] font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      >
                        {lang === "id" ? "Edit pesan" : "Edit message"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleCompose}
                    noValidate
                    className="mt-5 space-y-4"
                  >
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
                        onChange={(e) =>
                          setForm({ ...form, website: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-[13px] font-semibold text-[var(--fg)]"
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
                            if (errors.name)
                              setErrors({ ...errors, name: undefined });
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-err" : undefined
                          }
                          className="w-full min-h-[48px] rounded-[14px] border border-[var(--border)] bg-[var(--surface-raised)]/85 px-4 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--fg-faint)] transition-all focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25 sm:text-[15px]"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-err"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            <AlertCircle size={13} aria-hidden="true" />
                            <span>{errorText.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email-field"
                          className="mb-1.5 block text-[13px] font-semibold text-[var(--fg)]"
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
                            if (errors.email)
                              setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-err" : undefined
                          }
                          className="w-full min-h-[48px] rounded-[14px] border border-[var(--border)] bg-[var(--surface-raised)]/85 px-4 py-2.5 text-base text-[var(--fg)] placeholder:text-[var(--fg-faint)] transition-all focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25 sm:text-[15px]"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-err"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                          >
                            <AlertCircle size={13} aria-hidden="true" />
                            <span>{errorText.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--fg)]"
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
                          if (errors.message)
                            setErrors({ ...errors, message: undefined });
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-msg-err" : undefined
                        }
                        className="w-full resize-y rounded-[14px] border border-[var(--border)] bg-[var(--surface-raised)]/85 px-4 py-3 text-base text-[var(--fg)] placeholder:text-[var(--fg-faint)] transition-all focus:border-[var(--accent)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25 sm:text-[15px]"
                      />
                      {errors.message && (
                        <p
                          id="contact-msg-err"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          <AlertCircle size={13} aria-hidden="true" />
                          <span>{errorText.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <Magnetic className="w-full sm:w-auto">
                        <button
                          type="submit"
                          className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,113,227,0.45)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.97] sm:w-auto"
                        >
                          {lang === "id"
                            ? "Siapkan Pengiriman"
                            : "Prepare Message"}
                        </button>
                      </Magnetic>
                      <span className="text-[12px] text-[var(--fg-faint)]">
                        {lang === "id"
                          ? "Terhubung langsung ke Email & WhatsApp tanpa server perantara."
                          : "Connects directly via Email or WhatsApp with zero fake alerts."}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </DirectionalReveal>
          </div>
        </div>

        {/* Clean Refined Colophon */}
        <div className="mt-12 sm:mt-16">
          <DividerReveal viewport="immediate" />
          <FadeUpReveal distance={10} delay={0.06} viewport="immediate">
            <div className="flex flex-col gap-4 pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
              <p suppressHydrationWarning>
                © {new Date().getFullYear()} Nabil Robbani. {t.footer.rights}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="#about"
                  className="editorial-link py-1 font-medium hover:text-[var(--fg)]"
                >
                  {t.nav.about}
                </a>
                <a
                  href="#skills"
                  className="editorial-link py-1 font-medium hover:text-[var(--fg)]"
                >
                  {t.nav.skills}
                </a>
                <a
                  href="#projects"
                  className="editorial-link py-1 font-medium hover:text-[var(--fg)]"
                >
                  {t.nav.projects}
                </a>
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="apple-card-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] active:scale-95"
                >
                  <span>{lang === "id" ? "Atas" : "Top"}</span>
                  <ArrowUp size={13} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </FadeUpReveal>
        </div>
      </div>
    </footer>
  );
}
