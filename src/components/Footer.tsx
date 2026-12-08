import { BUSINESS_INFO } from '../data/businessData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-slate-950">
            {BUSINESS_INFO.shortName}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {BUSINESS_INFO.fullAddress} · Proprietor: {BUSINESS_INFO.proprietor}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
            Contact: {BUSINESS_INFO.phoneDisplay} · Non-VAT Reg. TIN: {BUSINESS_INFO.tin}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600"
        >
          <a href="#services" className="hover:text-slate-950 hover:underline hover:underline-offset-4">
            Services
          </a>
          <a
            href="#deployments"
            className="hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Installations
          </a>
          <a
            href="#credentials"
            className="hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Credentials
          </a>
          <a href="#contact" className="hover:text-slate-950 hover:underline hover:underline-offset-4">
            Contact
          </a>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-mono text-slate-800 tabular-nums hover:text-sky-900 hover:underline hover:underline-offset-4"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
          <a
            href={BUSINESS_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-800 hover:text-sky-950 hover:underline hover:underline-offset-4"
          >
            Facebook Page
          </a>
        </nav>
      </div>
    </footer>
  );
}
