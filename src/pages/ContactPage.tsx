import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    affiliation: '',
    topic: 'Research Collaboration',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.emailPlaceholder);
    } catch {
      // Ignore clipboard restriction
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please provide your name, email address, and inquiry message.');
      return;
    }
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address (e.g., name@institution.edu).');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${encodeURIComponent(
    PROFILE_DATA.emailPlaceholder,
  )}?subject=${encodeURIComponent(
    `[${form.topic || 'Academic Inquiry'}] from ${form.name || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nAffiliation: ${form.affiliation}\nEmail: ${form.email}\n\n${form.message}`,
  )}`;

  return (
    <div className="space-y-10">
      <PageHeader
        code="11"
        routePath="/contact"
        title="Contact & Academic Inquiries"
        subtitle="Institutional contact coordinates, office hours, scholarly links, and structured academic inquiry form."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Animated Institutional Details + Social Links */}
        <div className="space-y-6 lg:col-span-5">
          <TiltCard maxTilt={4} className="rounded-2xl">
            <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
                Institutional Details
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {PROFILE_DATA.department}
                    </div>
                    <div className="text-[var(--text-secondary)]">{PROFILE_DATA.university}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {PROFILE_DATA.officeRoom}
                    </div>
                    <div className="text-[var(--text-secondary)]">{PROFILE_DATA.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                  <div>
                    <div className="font-semibold text-[var(--text-primary)]">Office Hours</div>
                    <div className="text-[var(--text-secondary)]">{PROFILE_DATA.officeHours}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-orange)]" />
                    <span className="truncate font-mono text-xs text-[var(--text-primary)]">
                      {PROFILE_DATA.emailPlaceholder}
                    </span>
                  </div>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#10B981]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </TiltCard>

          <TiltCard maxTilt={4} className="rounded-2xl">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
              <div className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                Academic &amp; Social Registries
              </div>
              <div className="space-y-2.5">
                {PROFILE_DATA.socialLinks.map((link) => (
                  <motion.a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ x: 3 }}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2.5 transition-colors hover:border-[var(--accent-cobalt)]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {link.label}
                      </div>
                      <div className="font-mono text-[11px] text-[var(--text-muted)]">
                        {link.handle}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-[var(--accent-cobalt)]" />
                  </motion.a>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Academic Inquiry Form */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
          <div className="mb-5 font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
            Academic Inquiry Dispatch
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="inquiry-success"
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4 rounded-xl border border-[#10B981]/50 bg-[#10B981]/10 p-6"
              >
                <div className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  Inquiry Prepared &amp; Validated
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  Thank you, <strong>{form.name}</strong>. Your inquiry regarding{' '}
                  <span className="font-mono text-xs">{form.topic}</span> is formatted and ready.
                  Since this portfolio runs as a static frontend without a mail server, click below
                  to send via your local email client.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticButton href={mailtoHref} variant="primary">
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </MagneticButton>
                  <MagneticButton
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        affiliation: '',
                        topic: 'Research Collaboration',
                        message: '',
                      });
                    }}
                  >
                    <span>Compose Another Inquiry</span>
                  </MagneticButton>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="inquiry-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
                noValidate
              >
                <AnimatePresence>
                  {error && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="rounded-lg border border-[var(--accent-orange)] bg-[var(--accent-orange)]/10 px-4 py-2.5 text-xs text-[var(--accent-orange)]"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Dr. / Student Name"
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-shadow focus:border-[var(--accent-cobalt)] focus:ring-2 focus:ring-[var(--accent-cobalt)]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Institutional / Reply Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@institution.edu"
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-shadow focus:border-[var(--accent-cobalt)] focus:ring-2 focus:ring-[var(--accent-cobalt)]/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-affil"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      University / Organization
                    </label>
                    <input
                      id="inq-affil"
                      type="text"
                      value={form.affiliation}
                      onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
                      placeholder="[Institution Name]"
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-shadow focus:border-[var(--accent-cobalt)] focus:ring-2 focus:ring-[var(--accent-cobalt)]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="inq-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-shadow focus:border-[var(--accent-cobalt)] focus:ring-2 focus:ring-[var(--accent-cobalt)]/20 focus:outline-none"
                    >
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Doctoral / PG Advising">Doctoral / PG Advising</option>
                      <option value="Coursework & Office Hours">Coursework &amp; Office Hours</option>
                      <option value="Invited Talk / Peer Review">Invited Talk / Peer Review</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-msg"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Outline your research question, coursework inquiry, or collaboration proposal..."
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-shadow focus:border-[var(--accent-cobalt)] focus:ring-2 focus:ring-[var(--accent-cobalt)]/20 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <MagneticButton type="submit" variant="primary">
                    <Send className="h-4 w-4" />
                    <span>Prepare Inquiry</span>
                  </MagneticButton>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Client-side preparation (opens mailto draft)
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
