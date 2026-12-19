import { ArrowRight, Cpu, Mail, MapPin, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-stone-200/80 py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient background gradients */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-600/15 via-orange-600/15 to-rose-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-100 px-3 py-1 text-xs text-stone-600">
              <MapPin className="h-3.5 w-3.5 text-amber-600" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Building Intelligent Systems at the Intersection of{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-300 bg-clip-text text-transparent">
              IoT, Software &amp; AI
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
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
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-stone-100 px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Contact Me
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-600 transition-colors hover:border-amber-500/40 hover:text-stone-900"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-600 transition-colors hover:border-amber-500/40 hover:text-stone-900"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Kaushik S"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-600 transition-colors hover:border-amber-500/40 hover:text-stone-900"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Profile & Developer Console Visual */}
        <div className="relative lg:col-span-5" style={{ perspective: '1200px' }}>
          <div
            aria-hidden="true"
            className="orbit-3d pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full border border-orange-500/25"
          />
          <TiltCard className="glass-panel relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-stone-900/10">
            <div className="mb-4 flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-stone-600">
                <Terminal className="h-3.5 w-3.5 text-amber-600" />
                kaushik@iot-dev:~
              </div>
            </div>

            <div className="mb-4 overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-200 sm:aspect-[4/4]">
                <img
                  src="/profile.jpg"
                  alt="Kaushik S"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-stone-200 bg-white/80 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-stone-900">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="truncate text-xs text-amber-600">
                    BCA (IoT) · Kristu Jayanti University
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-700">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs leading-relaxed">
              <div>
                <span className="text-amber-600">$</span>{' '}
                <span className="text-stone-800">cat profile.json</span>
              </div>
              <div className="rounded-xl border border-stone-200/80 bg-stone-100/80 p-3.5 text-stone-700">
                <p>
                  <span className="text-orange-600">"name"</span>:{' '}
                  <span className="text-emerald-700">"Kaushik S"</span>,
                </p>
                <p>
                  <span className="text-orange-600">"degree"</span>:{' '}
                  <span className="text-emerald-700">"BCA (IoT)"</span>,
                </p>
                <p>
                  <span className="text-orange-600">"focus"</span>: [
                  <span className="text-amber-700">"ESP32"</span>,{' '}
                  <span className="text-amber-700">"Python"</span>,{' '}
                  <span className="text-amber-700">"React"</span>,{' '}
                  <span className="text-amber-700">"AI/MCP"</span>],
                </p>
                <p>
                  <span className="text-orange-600">"strengths"</span>:{' '}
                  <span className="text-emerald-700">"Debugging &amp; Root Cause Analysis"</span>
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-amber-700">
                  <Cpu className="h-4 w-4" />
                  <span>Hardware ↔ Software Bridge</span>
                </div>
                <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] text-amber-700">
                  ACTIVE
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
