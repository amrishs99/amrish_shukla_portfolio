import {
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  LayoutGrid,
  MonitorSmartphone,
  Network,
  ServerCog,
  Terminal,
} from 'lucide-react';

export function LinkedinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

/**
 * Renders official-style brand SVG icons or crisp Lucide icons for each skill.
 */
export function TechIcon({ icon, className = 'w-5 h-5' }) {
  switch (icon) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#EF652A" d="M12 3.6v16.7l5.9-1.5L19.2 3.6H12z" />
          <path
            fill="#FFF"
            d="M12 10.1H8.7l-.2-2.2H12V5.7H6.2l.6 6.6H12v-2.2zm0 5.6l-2.6-.7-.2-1.9H7l.3 3.6L12 18v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.1v2.2h2.9l-.3 2.8-2.6.7V18l4.7-1.3.6-6.6H12zm0-4.4v2.2h5.6l.2-2.2H12z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.6v16.7l5.9-1.5L19.2 3.6H12z" />
          <path
            fill="#FFF"
            d="M12 10.1H8.5l-.2-2.2H12V5.7H6.1l.6 6.6H12v-2.2zm0 5.6l-2.6-.7-.2-1.9H7l.3 3.6L12 18v-2.3z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.1v2.2h2.9l-.3 2.8-2.6.7V18l4.7-1.3.6-6.6H12zm0-4.4v2.2h5.6l.2-2.2H12z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#0F172A"
            d="M13.4 17.5c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.5-1.4-2.5-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.4 2.9 1.6l-1.6 1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.8.8 2.8 1.5 2.8 3.3 0 1.9-1.5 2.9-3.4 2.9-1.9 0-3.1-.9-3.7-2.1l1.8-1.1zm-5.8.2c.3.6.6 1.1 1.3 1.1.7 0 1.1-.3 1.1-1.3V10.6h2v6.9c0 2.1-1.2 3.1-3 3.1-1.6 0-2.6-.8-3.1-1.8l1.7-1.1z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
          <g fill="none" stroke="#38BDF8" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'reactrouter':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="6.5" cy="16.5" r="2.5" fill="#F44250" />
          <circle cx="17.5" cy="16.5" r="2.5" fill="#38BDF8" />
          <circle cx="12" cy="7" r="2.5" fill="#E2E8F0" />
          <path
            d="M8.4 14.8L10.7 9.1M15.6 14.8L13.3 9.1M9 16.5h6"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
          <path
            fill="#FFF"
            d="M9 7.5h3.8c1.7 0 2.8.8 2.8 2.2 0 1-.6 1.7-1.4 2 1.1.3 1.8 1.1 1.8 2.3 0 1.6-1.2 2.5-3.1 2.5H9V7.5zm2.1 3.5h1.5c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1h-1.5v2zm0 3.9h1.7c.8 0 1.3-.4 1.3-1.1s-.5-1.1-1.3-1.1h-1.7v2.2z"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.2S3.5 6.7 3.5 11.1c0 4.4 2.4 4.2 2.4 4.2h1.4v-2.1s-.1-2.4 2.3-2.4h4.1s2.2 0 2.2-2.2V4.7s.3-2.2-4-2.2zm-2.3 1.3c.4 0 .8.3.8.8s-.3.8-.8.8-.8-.3-.8-.8.4-.8.8-.8z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2V17h5.8s2.7.3 2.7-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.4v2.1s.1 2.4-2.3 2.4h-4.1s-2.2 0-2.2 2.2v3.9s-.3 2.2 4 2.2zm2.3-1.3c-.4 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.4.8-.8.8z"
          />
        </svg>
      );

    case 'django':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#092E20" stroke="#22C55E" strokeOpacity="0.4" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#4ADE80"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            dj
          </text>
        </svg>
      );

    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 3h6M10 3v5.2L5.2 17.4A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.6L14 8.2V3"
          />
          <path fill="#38BDF8" fillOpacity="0.35" d="M6.8 15.5h10.4l1 2.2A1.2 1.2 0 0 1 17 19.3H7a1.2 1.2 0 0 1-1.2-1.6l1-2.2z" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path fill="#FFFFFF" d="M12.8 5.8L7.8 13.2h4l-.6 5 5-7.4h-4l.6-5z" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#10AA50"
            d="M12 2.5s-4.8 4.9-4.8 10.3c0 3.9 2.3 6.7 4.2 7.8l.6 1.9.6-1.9c1.9-1.1 4.2-3.9 4.2-7.8C16.8 7.4 12 2.5 12 2.5z"
          />
          <path fill="#B8E986" fillOpacity="0.35" d="M12 3.2v17.2c1.8-1 3.9-3.6 3.9-7.4 0-4.9-3.9-9.8-3.9-9.8z" />
        </svg>
      );

    case 'mysql':
      return <Database className={`${className} text-sky-400`} />;

    case 'sqlite':
      return <Database className={`${className} text-cyan-300`} />;

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6" y="3" width="2.8" height="7" rx="1" fill="#38BDF8" />
          <rect x="6" y="13" width="2.8" height="7" rx="1" fill="#FACC15" />
          <rect x="10.6" y="6" width="2.8" height="14" rx="1" fill="#E2E8F0" />
          <rect x="15.2" y="3" width="2.8" height="12" rx="1" fill="#60A5FA" />
          <rect x="15.2" y="17" width="2.8" height="3.5" rx="1" fill="#F43F5E" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="none" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M12 2.5V12m0 0l8-5m-8 5L4 7m8 5v9.5" stroke="#60A5FA" strokeWidth="1.4" />
        </svg>
      );

    case 'matplotlib':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M12 12L18 7.5M12 12V3.5M12 12l5.5 6.5" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#22D3EE" />
        </svg>
      );

    case 'sklearn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="5.5" fill="#F97316" fillOpacity="0.85" />
          <circle cx="15" cy="10.5" r="4.5" fill="#38BDF8" fillOpacity="0.85" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#007ACC" d="M17.5 2.5L9.2 10.2 5 7.1 3.2 8.2v7.6l1.8 1.1 4.2-3.1 8.3 7.7 3.3-1.6V4.1l-3.3-1.6zM17.5 16.5l-5.1-4.5 5.1-4.5v9z" />
        </svg>
      );

    case 'git':
      return <GitBranch className={`${className} text-orange-400`} />;

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            className="text-slate-100"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case 'netlify':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="none" stroke="#22D3EE" strokeWidth="1.8" />
          <path d="M8.5 12h7M12 8.5v7" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,4 21,19.5 3,19.5" fill="#FFFFFF" />
        </svg>
      );

    case 'render':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#46E3B7" fillOpacity="0.18" stroke="#46E3B7" strokeWidth="1.5" />
          <path
            d="M8.5 16.5V7.5h4.2a3 3 0 0 1 0 6H8.5m4.2 0l3 3"
            fill="none"
            stroke="#46E3B7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'responsive':
      return <MonitorSmartphone className={`${className} text-cyan-400`} />;
    case 'api':
      return <Network className={`${className} text-blue-400`} />;
    case 'shield':
      return <KeyRound className={`${className} text-cyan-400`} />;
    case 'sql':
      return <FileCode2 className={`${className} text-blue-400`} />;
    case 'dbconnect':
      return <ServerCog className={`${className} text-sky-400`} />;
    case 'tkinter':
      return <LayoutGrid className={`${className} text-indigo-400`} />;
    case 'globe':
      return <Globe className={`${className} text-blue-400`} />;
    case 'terminal':
      return <Terminal className={`${className} text-cyan-400`} />;
    default:
      return <Code2 className={`${className} text-blue-400`} />;
  }
}
