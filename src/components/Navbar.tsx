import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResume } from '../utils/downloadResume';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-violet-300/50 bg-[#9178E5]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-wider text-slate-900 transition-colors hover:text-violet-600"
        >
          {PERSONAL_INFO.brandLogo}
        </a>

        {/* Desktop Floating Glass Pill Navigation */}
        <nav
          className="hidden items-center gap-6 rounded-full border border-violet-300/40 bg-white/60 px-6 py-2 shadow-sm shadow-violet-500/5 backdrop-blur-md md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-700 transition-colors hover:text-violet-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={downloadResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-300/50 bg-white/70 px-4 py-2 text-xs font-medium text-slate-800 shadow-sm transition-all hover:border-violet-500/50 hover:bg-white"
          >
            <Download className="h-3.5 w-3.5 text-violet-600" />
            Resume
          </button>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-sm transition-all hover:bg-violet-700"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-700 transition-colors hover:text-slate-900 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-violet-300/50 bg-[#9178E5]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                downloadResume();
                setMobileOpen(false);
              }}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/10 px-4 py-2.5 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-500/20"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
