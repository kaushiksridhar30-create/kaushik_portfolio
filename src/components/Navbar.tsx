import { useState } from 'react';
import { Download, Menu, Wallet, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResume } from '../utils/downloadResume';
import { shortenAddress, useWeb3Wallet } from '../hooks/useWeb3Wallet';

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
  const { address, networkName, connecting, error, connect, disconnect } =
    useWeb3Wallet();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#FAF7F2]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-wider text-stone-900 transition-colors hover:text-amber-600"
        >
          {PERSONAL_INFO.brandLogo}
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 transition-colors hover:text-stone-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={address ? disconnect : connect}
            disabled={connecting}
            title={
              error ??
              (address
                ? `Connected (${networkName}) — click to disconnect`
                : 'Connect Web3 Wallet')
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-700 transition-all hover:bg-amber-500/20 disabled:opacity-60"
          >
            <Wallet className="h-3.5 w-3.5" />
            {connecting
              ? 'Connecting...'
              : address
                ? `${shortenAddress(address)}${networkName ? ` · ${networkName}` : ''}`
                : 'Connect Wallet'}
          </button>

          <button
            type="button"
            onClick={downloadResume}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-stone-100 px-3.5 py-2 text-xs font-medium text-stone-900 transition-all hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-stone-900"
          >
            <Download className="h-3.5 w-3.5 text-amber-600" />
            Resume
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-stone-200 bg-stone-100 p-2 text-stone-700 transition-colors hover:text-stone-900 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FAF7F2]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2 text-sm text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={address ? disconnect : connect}
              disabled={connecting}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-500/20"
            >
              <Wallet className="h-4 w-4" />
              {connecting
                ? 'Connecting...'
                : address
                  ? `${shortenAddress(address)} (Disconnect)`
                  : 'Connect Web3 Wallet'}
            </button>
            <button
              type="button"
              onClick={() => {
                downloadResume();
                setMobileOpen(false);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-stone-200 bg-stone-100 px-4 py-2.5 text-sm font-medium text-stone-900 transition-colors hover:bg-amber-500/10"
            >
              <Download className="h-4 w-4 text-amber-600" />
              Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
