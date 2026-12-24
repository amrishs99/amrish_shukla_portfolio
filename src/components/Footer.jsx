import { Mail, MessageCircle, Phone, Terminal } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './TechIcons';
import {
  NAV_LINKS,
  PERSONAL_INFO,
  PORTFOLIO_CONFIG,
} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-blue-400/15 bg-[#050914] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-cyan-400">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="text-base font-extrabold tracking-wider text-white">
                {PERSONAL_INFO.shortLogo}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-cyan-300">
              {PERSONAL_INFO.title}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Building responsive web applications with React.js, JavaScript,
              Python, Django, Flask, and SQL/MongoDB databases.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PERSONAL_INFO.email
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919935701654"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Social Media
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {/* WhatsApp (active) */}
                <a
                  href={`https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Amrish, I visited your portfolio and would like to connect.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="Chat on WhatsApp"
                  className="btn-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/55 bg-emerald-500/15 text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/25 hover:text-white hover:shadow-[0_0_12px_rgba(52,211,153,0.35)]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>

                {/* Instagram */}
                {PORTFOLIO_CONFIG.instagramUrl ? (
                  <a
                    href={PORTFOLIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram Profile"
                    title="Instagram"
                    className="btn-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-pink-500/55 bg-pink-500/15 text-pink-300 transition-all hover:border-pink-400 hover:bg-pink-500/25 hover:text-white hover:shadow-[0_0_12px_rgba(244,114,182,0.35)]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="Instagram URL not added yet — update instagramUrl in portfolioData.js"
                    aria-label="Instagram (URL not added yet)"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-pink-500/45 bg-pink-500/10 text-pink-300/85 transition-all hover:border-pink-400/80 hover:shadow-[0_0_10px_rgba(244,114,182,0.25)]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                )}

                {/* LinkedIn */}
                {PORTFOLIO_CONFIG.linkedinUrl ? (
                  <a
                    href={PORTFOLIO_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                    className="btn-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/55 bg-sky-500/15 text-sky-300 transition-all hover:border-sky-400 hover:bg-sky-500/25 hover:text-white hover:shadow-[0_0_12px_rgba(56,189,248,0.35)]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="LinkedIn URL not added yet — update linkedinUrl in portfolioData.js"
                    aria-label="LinkedIn (URL not added yet)"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/45 bg-sky-500/10 text-sky-300/85 transition-all hover:border-sky-400/80 hover:shadow-[0_0_10px_rgba(56,189,248,0.25)]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                )}

                {/* Facebook */}
                {PORTFOLIO_CONFIG.facebookUrl ? (
                  <a
                    href={PORTFOLIO_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Profile"
                    title="Facebook"
                    className="btn-interactive flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/55 bg-blue-500/15 text-blue-300 transition-all hover:border-blue-400 hover:bg-blue-500/25 hover:text-white hover:shadow-[0_0_12px_rgba(96,165,250,0.35)]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="Facebook URL not added yet — update facebookUrl in portfolioData.js"
                    aria-label="Facebook (URL not added yet)"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/45 bg-blue-500/10 text-blue-300/85 transition-all hover:border-blue-400/80 hover:shadow-[0_0_10px_rgba(96,165,250,0.25)]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 {PERSONAL_INFO.fullName}. All Rights Reserved.</p>
          <p className="font-mono">
            {PERSONAL_INFO.location} Full Stack Developer
          </p>
        </div>
      </div>
    </footer>
  );
}
