import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { LinkedinIcon } from './TechIcons';
import { PERSONAL_INFO, PORTFOLIO_CONFIG } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  _gotcha: '',
};

const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
const isFormspreeConfigured =
  Boolean(FORMSPREE_ENDPOINT) && !FORMSPREE_ENDPOINT.includes('your_form_id');

export function Contact({ onDownloadResume }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', title: string, detail: string, fallbackPayload?: object }
  const [copiedField, setCopiedField] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate concurrent submissions
    if (submittingRef.current || isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    // Honeypot check: if filled by a bot, abort without sending
    if (form._gotcha) return;

    const trimmedPayload = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    if (!isFormspreeConfigured) {
      setSubmitStatus({
        type: 'error',
        title: 'Email notification service is not configured yet.',
        detail:
          'Add your Formspree endpoint to VITE_FORMSPREE_ENDPOINT in .env to enable direct submission. Your message has not been discarded—you can send it directly via your email app or copy it below.',
        fallbackPayload: trimmedPayload,
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedPayload.fullName,
          email: trimmedPayload.email,
          subject: trimmedPayload.subject,
          _subject: `[Portfolio] ${trimmedPayload.subject}`,
          _replyto: trimmedPayload.email,
          message: trimmedPayload.message,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setForm(INITIAL_FORM);
        setErrors({});
        setSubmitStatus({
          type: 'success',
          title: 'Message sent successfully!',
          detail: `Thank you for reaching out. Your message has been delivered to ${PERSONAL_INFO.email}.`,
        });
      } else {
        const apiError =
          data?.errors?.map((err) => err.message).join(' ') ||
          data?.error ||
          'The email service rejected the submission. Please try again.';
        setSubmitStatus({
          type: 'error',
          title: 'Could not send message.',
          detail: apiError,
          fallbackPayload: trimmedPayload,
        });
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        title: 'Network error while sending message.',
        detail:
          'Unable to reach the email service right now. Please check your connection and try again, or use the direct email option below.',
        fallbackPayload: trimmedPayload,
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopy = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const fallbackPayload = submitStatus?.fallbackPayload;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_INFO.email
  )}${
    fallbackPayload
      ? `&su=${encodeURIComponent(fallbackPayload.subject)}&body=${encodeURIComponent(
          `Name: ${fallbackPayload.fullName}\nEmail: ${fallbackPayload.email}\n\n${fallbackPayload.message}`
        )}`
      : ''
  }`;

  const whatsappHref = `https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Amrish, I visited your portfolio and would like to connect regarding an opportunity.'
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // GET IN TOUCH"
          title="Let's Work Together"
          subtitle="Have an opportunity or project in mind? Let's connect and build something meaningful."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Info + Resume CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Direct Contact Cards */}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                PERSONAL_INFO.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-cyan-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    Email Address
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            </a>

            <a
              href="tel:+919935701654"
              className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">
                    WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Chat on WhatsApp ({PERSONAL_INFO.phone})
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            </a>

            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] text-slate-400 uppercase">
                  Location
                </p>
                <p className="text-sm font-semibold text-white">
                  {PERSONAL_INFO.location}
                </p>
                <p className="text-xs text-slate-400">
                  Permanent: {PERSONAL_INFO.permanentLocation}
                </p>
              </div>
            </div>

            {/* Social Placeholders (or live links once provided) */}
            <div className="grid grid-cols-2 gap-3">
              {PORTFOLIO_CONFIG.githubUrl ? (
                <a
                  href={PORTFOLIO_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-semibold text-white"
                >
                  <FolderGit2 className="h-4 w-4 text-cyan-400" />
                  GitHub
                </a>
              ) : (
                <div className="glass-card flex items-center gap-2.5 rounded-xl border-dashed p-3.5 text-xs text-slate-400">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>GitHub (Not added yet)</span>
                </div>
              )}

              {PORTFOLIO_CONFIG.linkedinUrl ? (
                <a
                  href={PORTFOLIO_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card glass-card-hover flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-semibold text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-blue-400" />
                  LinkedIn
                </a>
              ) : (
                <div className="glass-card flex items-center gap-2.5 rounded-xl border-dashed p-3.5 text-xs text-slate-400">
                  <LinkedinIcon className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>LinkedIn (Not added yet)</span>
                </div>
              )}
            </div>

            {/* Prominent Download Resume Box */}
            <div className="glass-card rounded-2xl border-blue-400/25 bg-gradient-to-br from-blue-600/15 to-cyan-500/10 p-5">
              <p className="text-sm font-bold text-white">
                Looking for my full ATS Resume?
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Download my PDF resume with complete project, apprenticeship, and
                academic details.
              </p>
              <button
                type="button"
                onClick={onDownloadResume}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </button>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-400">
              Fill out the form below to send a message directly to{' '}
              <span className="text-cyan-300">{PERSONAL_INFO.fullName}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot field for spam protection */}
              <input
                type="text"
                name="_gotcha"
                value={form._gotcha}
                onChange={(e) => handleChange('_gotcha', e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={`w-full rounded-xl border bg-[#060B18]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#060B18]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Opportunity / Project Inquiry"
                  className={`w-full rounded-xl border bg-[#060B18]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-white/10 focus:border-cyan-400/60'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className={`w-full resize-y rounded-xl border bg-[#060B18]/85 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/70 focus:border-rose-400'
                      : 'border-white/10 focus:border-cyan-400/60'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-interactive inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>

            {/* Submission Feedback (Success or Error — never silent) */}
            {submitStatus && (
              <div
                role={submitStatus.type === 'error' ? 'alert' : 'status'}
                className={`mt-6 rounded-xl border p-4 text-sm text-slate-200 ${
                  submitStatus.type === 'success'
                    ? 'border-emerald-400/35 bg-emerald-500/10'
                    : 'border-rose-400/35 bg-rose-500/10'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold text-white">
                      {submitStatus.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {submitStatus.detail}
                    </p>
                    {fallbackPayload && (
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={gmailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open in Gmail
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              'message',
                              `To: ${PERSONAL_INFO.email}\nSubject: ${fallbackPayload.subject}\nFrom: ${fallbackPayload.fullName} (${fallbackPayload.email})\n\n${fallbackPayload.message}`
                            )
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:text-white"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          {copiedField === 'message'
                            ? 'Copied!'
                            : 'Copy Message'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
