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
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormSubmitted(true);
        form.reset();
        showToast('Message transmitted successfully.', 'success');
        setTimeout(() => setFormSubmitted(false), 6000);
      } else {
        setSubmitError(true);
        showToast('Direct transmission unavailable. Click below to open mail client.', 'error');
      }
    } catch {
      setSubmitError(true);
      showToast('Network issue. Click below to open mail client.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-line scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-mono text-cyan uppercase tracking-wider font-semibold">
                06 — CONTACT
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-content-primary tracking-tight font-sans">
                LET'S BUILD<br />SOMETHING<span className="text-cyan">.</span>
              </h2>
              <p className="text-sm text-content-secondary leading-relaxed font-sans pt-2">
                Have a project, technical opportunity, research initiative, or engineering problem worth discussing? Let's connect.
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs text-content-secondary pt-4">
              <div>
                <span className="text-content-muted block text-[10px] uppercase">Direct Email</span>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-content-primary hover:text-cyan transition-colors font-sans text-sm font-semibold"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 text-content-muted hover:text-content-primary transition-colors cursor-pointer"
                    title="Copy email"
                  >
                    {copied ? <Check size={13} className="text-cyan" /> : <Copy size={13} />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-content-muted block text-[10px] uppercase">Location</span>
                <span className="text-content-primary font-sans text-sm">{contactInfo.location}</span>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 text-xs">
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-content-secondary hover:text-content-primary transition-colors"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight size={11} />
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-content-secondary hover:text-content-primary transition-colors"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={11} />
                </a>
                <a
                  href={contactInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyan hover:underline transition-colors font-bold"
                >
                  <span>RESUME PDF</span>
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-7 bg-surface/90 p-6 sm:p-8 rounded-xl border border-line space-y-4 font-mono text-xs">
            <h3 className="text-xs uppercase tracking-wider text-content-primary font-bold">
              TRANSMIT A MESSAGE
            </h3>

            {formSubmitted && (
              <div className="p-3.5 rounded bg-surface-elevated border border-cyan text-cyan text-xs font-mono">
                Message transmitted successfully. Tanishk will respond shortly.
              </div>
            )}

            {submitError && (
              <div className="p-3.5 rounded bg-surface-elevated border border-red-500/40 text-red-300 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>Form submission is temporarily limited.</span>
                <a
                  href={`mailto:${contactInfo.email}?subject=Inquiry from Portfolio`}
                  className="px-3 py-1 bg-surface border border-line rounded text-content-primary hover:text-cyan text-xs font-bold transition-colors inline-block text-center"
                >
                  Click to Email Directly →
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-content-muted mb-1 text-[11px]">
                    NAME *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line rounded text-content-primary text-xs focus:outline-none focus:border-cyan transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-content-muted mb-1 text-[11px]">
                    EMAIL *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="your.email@domain.com"
                    className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line rounded text-content-primary text-xs focus:outline-none focus:border-cyan transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-content-muted mb-1 text-[11px]">
                  SUBJECT / OPPORTUNITY *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Internship / Engineering Role / Collaboration"
                  className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line rounded text-content-primary text-xs focus:outline-none focus:border-cyan transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-content-muted mb-1 text-[11px]">
                  MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Details about the role, project, or topic..."
                  className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line rounded text-content-primary text-xs focus:outline-none focus:border-cyan transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-content-primary hover:bg-white text-surface-deep font-bold text-xs rounded transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Send size={13} />
                <span>{submitting ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
