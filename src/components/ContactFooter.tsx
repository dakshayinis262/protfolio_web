import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactFooter() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: PROFILE.email,
      copyValue: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: PROFILE.phone,
      copyValue: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      external: false,
    },
    {
      id: 'location',
      label: 'Location',
      value: PROFILE.location,
      copyValue: PROFILE.location,
      href: null,
      icon: MapPin,
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: PROFILE.linkedinDisplay,
      copyValue: PROFILE.linkedinUrl,
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: PROFILE.githubDisplay,
      copyValue: PROFILE.githubUrl,
      href: PROFILE.githubUrl,
      icon: Github,
      external: true,
    },
  ];

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setToastMessage(`${label} copied to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
      window.setTimeout(() => {
        setToastMessage((current) =>
          current === `${label} copied to clipboard.` ? null : current
        );
      }, 3000);
    } catch {
      setToastMessage(`Unable to copy ${label.toLowerCase()} automatically.`);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const senderName = name.trim();
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setToastMessage(`Thank you, ${senderName}. Your message has been recorded!`);

    window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  return (
    <>
      <section id="contact" className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-400">Contact</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Open to software development internships, AI/ML collaborations, and engineering opportunities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="surface-glass rounded-2xl border border-slate-800 p-6 sm:p-8">
                <h3 className="border-b border-slate-800 pb-4 text-base font-bold text-slate-50">
                  Direct Contact Details
                </h3>

                <ul className="mt-5 divide-y divide-slate-800/70">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    const isCopied = copiedId === item.id;
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <Icon
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-400">{item.label}</p>
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.external ? '_blank' : undefined}
                                rel={item.external ? 'noopener noreferrer' : undefined}
                                className="mt-0.5 inline-flex items-center gap-1 break-all text-sm font-medium text-slate-100 transition-colors hover:text-sky-400"
                              >
                                <span className="truncate">{item.value}</span>
                                {item.external && (
                                  <ExternalLink
                                    className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                    aria-hidden="true"
                                  />
                                )}
                              </a>
                            ) : (
                              <p className="mt-0.5 text-sm font-medium text-slate-100">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.copyValue, item.label)}
                          aria-label={`Copy ${item.label}`}
                          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="surface-glass rounded-2xl border border-slate-800 p-6 sm:p-8"
              >
                <h3 className="border-b border-slate-800 pb-4 text-base font-bold text-slate-50">
                  Send a Message
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about an internship, project, or opportunity..."
                    className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="no-print border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Dakshayini S. Built with passion for AI &amp; Software Development.</p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-100"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-100"
            >
              LinkedIn
            </a>
            <a href="#home" className="transition-colors hover:text-sky-400">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-sky-400/40 bg-slate-900/95 px-4 py-3 text-sm font-medium text-slate-100 shadow-xl backdrop-blur-md"
        >
          <Check className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
