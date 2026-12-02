import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, MessageSquare, Send, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';
import { GitHubIcon, LinkedInIcon } from './TechIcons';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SentMessageRecord {
  id: string;
  name: string;
  maskedEmail: string;
  subject: string;
  message: string;
  createdAt: string;
}

const LOCAL_STORAGE_KEY = 'krupa_portfolio_messages_v1';

function maskEmailAddress(email: string): string {
  const atIndex = email.indexOf('@');
  if (atIndex <= 0) return '***';
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}

function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSentDraft, setLastSentDraft] = useState<FormValues | null>(null);
  const [sentMessages, setSentMessages] = useState<SentMessageRecord[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(true);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadMessages() {
      try {
        const res = await fetch('/api/messages');
        if (!res.ok) throw new Error('Server unavailable');
        const data = (await res.json()) as { messages?: SentMessageRecord[] };
        if (active && Array.isArray(data.messages)) {
          setSentMessages(data.messages);
          setIsLoadingMessages(false);
          return;
        }
      } catch {
        // Fallback to browser storage if running as a pure static build
        try {
          const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (active && cached) {
            const parsed = JSON.parse(cached) as SentMessageRecord[];
            if (Array.isArray(parsed)) {
              setSentMessages(parsed);
            }
          }
        } catch {
          // Ignore storage read errors
        }
      }
      if (active) setIsLoadingMessages(false);
    }

    loadMessages();
    return () => {
      active = false;
    };
  }, []);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject for your message.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          message?: SentMessageRecord;
          messages?: SentMessageRecord[];
        };
        if (Array.isArray(data.messages)) {
          setSentMessages(data.messages);
        } else if (data.message) {
          setSentMessages((prev) => [data.message!, ...prev]);
        }
        setLastSentDraft(payload);
        setValues({ name: '', email: '', subject: '', message: '' });
        setIsSubmitting(false);
        return;
      }

      const errorData = (await res.json().catch(() => null)) as { error?: string } | null;
      if (res.status >= 400 && res.status < 500 && errorData?.error) {
        setSubmitError(errorData.error);
        setIsSubmitting(false);
        return;
      }

      throw new Error('Server unavailable');
    } catch {
      // Static hosting fallback: persist locally in browser storage
      const localRecord: SentMessageRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: payload.name,
        maskedEmail: maskEmailAddress(payload.email),
        subject: payload.subject,
        message: payload.message,
        createdAt: new Date().toISOString(),
      };
      setSentMessages((prev) => {
        const next = [localRecord, ...prev];
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
      setLastSentDraft(payload);
      setValues({ name: '', email: '', subject: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.socials.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const mailtoHref = lastSentDraft
    ? `mailto:${PORTFOLIO_DATA.socials.email}?subject=${encodeURIComponent(
        lastSentDraft.subject
      )}&body=${encodeURIComponent(
        `Hi Krupa,\n\n${lastSentDraft.message}\n\nFrom: ${lastSentDraft.name} (${lastSentDraft.email})`
      )}`
    : `mailto:${PORTFOLIO_DATA.socials.email}`;

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance mb-4">
              {PORTFOLIO_DATA.contact.heading}
            </h2>
            <p className="text-base leading-relaxed text-[#A0A9BC]">
              {PORTFOLIO_DATA.contact.description}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Profiles & Email */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#101729] hairline-border space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5F7FF] mb-1">
                  Direct Channels
                </h3>
                <p className="text-sm text-[#A0A9BC]">
                  Reach out via LinkedIn, GitHub, or email.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={PORTFOLIO_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#080B16] hairline-border hover:border-[#5B8CFF]/45 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#101729] hairline-border flex items-center justify-center text-[#5B8CFF] shrink-0">
                      <LinkedInIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F5F7FF]">LinkedIn</p>
                      <p className="text-xs text-[#A0A9BC] truncate">/in/krupa-kg</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#5B8CFF] group-hover:underline shrink-0">
                    Connect
                  </span>
                </a>

                <a
                  href={PORTFOLIO_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#080B16] hairline-border hover:border-[#5B8CFF]/45 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#101729] hairline-border flex items-center justify-center text-[#9B7BFF] shrink-0">
                      <GitHubIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F5F7FF]">GitHub</p>
                      <p className="text-xs text-[#A0A9BC] truncate">@krupakg0-stack</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#9B7BFF] group-hover:underline shrink-0">
                    Explore
                  </span>
                </a>

                <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#080B16] hairline-border">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#101729] hairline-border flex items-center justify-center text-[#5B8CFF] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F5F7FF]">Email</p>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.socials.email}`}
                        className="font-mono text-xs text-[#A0A9BC] hover:text-[#5B8CFF] transition-colors truncate block"
                      >
                        {PORTFOLIO_DATA.socials.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101729] hairline-border text-xs font-medium text-[#CBD5EC] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#5B8CFF]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#101729] hairline-border space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F5F7FF] mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues({ ...values, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B16] hairline-border text-sm text-[#F5F7FF] placeholder:text-[#A0A9BC]/50 focus:outline-none focus:border-[#5B8CFF] focus:ring-1 focus:ring-[#5B8CFF] transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#F5F7FF] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues({ ...values, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 rounded-xl bg-[#080B16] hairline-border text-sm text-[#F5F7FF] placeholder:text-[#A0A9BC]/50 focus:outline-none focus:border-[#5B8CFF] focus:ring-1 focus:ring-[#5B8CFF] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F5F7FF] mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues({ ...values, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Project idea, collaboration, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B16] hairline-border text-sm text-[#F5F7FF] placeholder:text-[#A0A9BC]/50 focus:outline-none focus:border-[#5B8CFF] focus:ring-1 focus:ring-[#5B8CFF] transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F5F7FF] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues({ ...values, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 rounded-xl bg-[#080B16] hairline-border text-sm text-[#F5F7FF] placeholder:text-[#A0A9BC]/50 focus:outline-none focus:border-[#5B8CFF] focus:ring-1 focus:ring-[#5B8CFF] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p className="flex items-center gap-2 text-xs text-rose-400" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {submitError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF]"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4" />
                </button>

                <span className="text-xs text-[#A0A9BC]">
                  Messages appear below once sent.
                </span>
              </div>

              {/* Confirmation after sending */}
              {lastSentDraft && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#080B16] hairline-border-strong flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#F5F7FF]">
                    <CheckCircle2 className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Message sent by {lastSentDraft.name}</p>
                      <p className="text-xs text-[#A0A9BC] mt-0.5">
                        Recorded in the messages list below.
                      </p>
                    </div>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101729] hairline-border text-xs font-medium text-[#CBD5EC] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/45 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#5B8CFF]" />
                    Also Open in Email App
                  </a>
                </div>
              )}
            </form>
          </Reveal>
        </div>

        {/* Sent Messages Log: Who Messaged & What They Messaged */}
        {(sentMessages.length > 0 || !isLoadingMessages) && sentMessages.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#101729] hairline-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[rgba(148,173,255,0.12)]">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-[#5B8CFF]" />
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF]">
                    Messages Received
                  </h3>
                </div>
                <p className="font-mono text-xs text-[#A0A9BC] tabular-nums">
                  {sentMessages.length} {sentMessages.length === 1 ? 'message' : 'messages'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sentMessages.map((entry) => (
                  <article
                    key={entry.id}
                    className="p-5 rounded-xl bg-[#080B16] hairline-border flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-[#101729] hairline-border flex items-center justify-center text-[#5B8CFF] shrink-0">
                            <User className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#F5F7FF] truncate">
                              {entry.name}
                            </p>
                            <p className="font-mono text-xs text-[#A0A9BC] truncate">
                              {entry.maskedEmail}
                            </p>
                          </div>
                        </div>
                        <time
                          dateTime={entry.createdAt}
                          className="font-mono text-[11px] text-[#A0A9BC] whitespace-nowrap shrink-0 tabular-nums"
                        >
                          {formatTimestamp(entry.createdAt)}
                        </time>
                      </div>

                      <p className="text-sm font-medium text-[#CBD5EC] mt-3 mb-1.5">
                        {entry.subject}
                      </p>
                      <p className="text-sm leading-relaxed text-[#A0A9BC] whitespace-pre-wrap break-words">
                        {entry.message}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
