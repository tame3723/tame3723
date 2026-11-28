import React, { useState } from 'react';
import { Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { contactInfo } from '../data/skills';
import { useToast } from './Toast';

export const ContactSection: React.FC = () => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    showToast('Email address copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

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
        showToast('Submission error. Please email directly.', 'error');
      }
    } catch (err) {
      showToast('Network error. Please email directly.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                06 — CONTACT
              </div>
              <h2 className="text-3xl font-extrabold text-zinc-100 tracking-tight">
                Get in Touch.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                Open to software engineering, data science, and machine learning opportunities, research initiatives, and technical collaborations.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs text-zinc-400 pt-2">
              <div>
                <span className="text-zinc-500 block text-[10px] uppercase">Direct Email</span>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-zinc-200 hover:text-emerald-400 transition-colors font-sans text-sm font-semibold"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
                    title="Copy email"
                  >
                    {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-zinc-500 block text-[10px] uppercase">Location</span>
                <span className="text-zinc-300 font-sans text-sm">{contactInfo.location}</span>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 text-xs">
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight size={11} />
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={11} />
                </a>
                <a
                  href={contactInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>RESUME PDF</span>
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Form */}
          <div className="lg:col-span-7 bg-zinc-950 p-6 sm:p-8 rounded border border-zinc-800 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-300 font-bold">
              Direct Message
            </h3>

            {formSubmitted && (
              <div className="p-3 rounded bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs font-mono">
                Message transmitted successfully. Tanishk will reply shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-zinc-400 mb-1 text-[11px]">
                    NAME *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200 text-xs focus:outline-none focus:border-zinc-600 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-zinc-400 mb-1 text-[11px]">
                    EMAIL *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="your.email@domain.com"
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200 text-xs focus:outline-none focus:border-zinc-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-zinc-400 mb-1 text-[11px]">
                  SUBJECT / OPPORTUNITY *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Internship / Full-time Role / Collaboration"
                  className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200 text-xs focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-zinc-400 mb-1 text-[11px]">
                  MESSAGE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Details about the role, team, or project..."
                  className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200 text-xs focus:outline-none focus:border-zinc-600 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-zinc-100 hover:bg-white text-zinc-900 font-bold text-xs rounded transition-colors disabled:opacity-50 cursor-pointer"
              >
                <Send size={12} />
                <span>{submitting ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
