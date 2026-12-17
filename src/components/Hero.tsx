import { ArrowRight, Cpu, Mail, MapPin, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/6 py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-600/15 via-orange-600/15 to-rose-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Building Intelligent Systems at the Intersection of{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-300 bg-clip-text text-transparent">
              IoT, Software &amp; AI
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PERSONAL_INFO.heroSubheading}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-amber-600/20 transition-all hover:brightness-110"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Contact Me
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-amber-500/40 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-amber-500/40 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Kaushik S"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-amber-500/40 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Profile & Developer Console Visual */}
        <div className="lg:col-span-5">
          <div className="glass-panel relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-black/50">
            <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Terminal className="h-3.5 w-3.5 text-amber-400" />
                kaushik@iot-dev:~
              </div>
            </div>

            <div className="mb-4 flex items-center gap-4 rounded-xl border border-white/8 bg-black/30 p-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-amber-500/40 bg-zinc-900 shadow-md shadow-amber-500/10">
                <img
                  src="/profile.png"
                  alt="Kaushik S"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="truncate text-xs text-amber-400">
                  BCA (IoT) · Kristu Jayanti University
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-400">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs leading-relaxed">
              <div>
                <span className="text-amber-400">$</span>{' '}
                <span className="text-zinc-200">cat profile.json</span>
              </div>
              <div className="rounded-xl border border-white/6 bg-black/40 p-3.5 text-zinc-300">
                <p>
                  <span className="text-orange-400">"name"</span>:{' '}
                  <span className="text-emerald-300">"Kaushik S"</span>,
                </p>
                <p>
                  <span className="text-orange-400">"degree"</span>:{' '}
                  <span className="text-emerald-300">"BCA (IoT)"</span>,
                </p>
                <p>
                  <span className="text-orange-400">"focus"</span>: [
                  <span className="text-amber-300">"ESP32"</span>,{' '}
                  <span className="text-amber-300">"Python"</span>,{' '}
                  <span className="text-amber-300">"React"</span>,{' '}
                  <span className="text-amber-300">"AI/MCP"</span>],
                </p>
                <p>
                  <span className="text-orange-400">"strengths"</span>:{' '}
                  <span className="text-emerald-300">"Debugging &amp; Root Cause Analysis"</span>
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-amber-300">
                  <Cpu className="h-4 w-4" />
                  <span>Hardware ↔ Software Bridge</span>
                </div>
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-300">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
