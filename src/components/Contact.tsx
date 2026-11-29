import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { contactInfo } from '../data/skills';
import { useToast } from './Toast';

export const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    showToast('Email address copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(contactInfo.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormSubmitted(true);
        form.reset();
        showToast('Message sent successfully.', 'success');
        setTimeout(() => setFormSubmitted(false), 6000);
      } else {
        setSubmitError(true);
        showToast('Form unavailable — please email directly.', 'error');
      }
    } catch {
      setSubmitError(true);
      showToast('Network error — please email directly.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 pt-6 space-y-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron">
          <span className="w-[22px] h-px bg-saffron" />
          <span>07 / Get In Touch</span>
        </div>
        <h2 className="font-display text-[clamp(40px,6.5vw,76px)] font-semibold tracking-[-0.07em] leading-[0.94] text-lighttext">
          LET&apos;S BUILD <br />
          <span className="text-saffron">TOGETHER.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Contact Metadata */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-sm text-lighttext-muted leading-relaxed">
            Reach out for engineering projects, research collaborations, or technical discussions.
          </p>

          <div className="space-y-4 pt-2 border-t border-lighttext/15">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1">
                Direct Email
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-display text-lg font-semibold text-lighttext hover:text-saffron transition-colors underline decoration-lighttext/25 underline-offset-4 hover:decoration-saffron"
                >
                  {contactInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] dark-glass-tile text-[11px] font-mono text-lighttext-muted hover:text-saffron transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={12} className="text-saffron" />
                      <span className="text-saffron">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1">
                Location
              </div>
              <div className="text-sm text-lighttext-muted">{contactInfo.location}</div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-lighttext-muted hover:text-lighttext transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-lighttext-muted hover:text-lighttext transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={contactInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-saffron hover:underline"
              >
                <span>Resume</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 dark-glass-tile rounded-[5px] p-5 sm:p-6 space-y-4">
          {formSubmitted && (
            <div className="p-3 rounded-[3px] bg-saffron/10 border border-saffron/35 text-saffron text-xs font-mono">
              Message sent. Thank you for reaching out.
            </div>
          )}

          {submitError && (
            <div className="p-3 rounded-[3px] bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>Form submission is temporarily unavailable.</span>
              <a
                href={`mailto:${contactInfo.email}?subject=Inquiry from Portfolio`}
                className="text-saffron underline font-semibold"
              >
                Email directly →
              </a>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="name" className="block font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-obsidian-deep/80 border border-lighttext/15 rounded-[3px] text-lighttext text-sm placeholder:text-lighttext-faint focus:outline-none focus:border-saffron transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="you@domain.com"
                  className="w-full px-3.5 py-2.5 bg-obsidian-deep/80 border border-lighttext/15 rounded-[3px] text-lighttext text-sm placeholder:text-lighttext-faint focus:outline-none focus:border-saffron transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1.5">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                placeholder="Project / Collaboration / Opportunity"
                className="w-full px-3.5 py-2.5 bg-obsidian-deep/80 border border-lighttext/15 rounded-[3px] text-lighttext text-sm placeholder:text-lighttext-faint focus:outline-none focus:border-saffron transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-mono text-[10px] uppercase tracking-wider text-lighttext-faint mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Details..."
                className="w-full px-3.5 py-2.5 bg-obsidian-deep/80 border border-lighttext/15 rounded-[3px] text-lighttext text-sm placeholder:text-lighttext-faint focus:outline-none focus:border-saffron transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-saffron hover:bg-transparent hover:text-saffron border border-saffron text-obsidian font-semibold text-xs tracking-wide rounded-[3px] transition-all disabled:opacity-50 cursor-pointer"
            >
              <Send size={13} />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
