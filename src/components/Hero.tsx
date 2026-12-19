import { ArrowDown, ArrowRight, Cpu, Mail, MapPin, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-violet-300/30 bg-gradient-to-br from-[#9D8DF1] via-[#5B45B0] to-[#23144D] py-20 text-white sm:py-28 lg:py-32"
    >
      {/* Atmospheric magenta & violet radial glows */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-32 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-400/30 via-violet-400/25 to-indigo-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-500/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-violet-100 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-fuchsia-300" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Building Intelligent Systems at the Intersection of{' '}
            <span className="bg-gradient-to-r from-fuchsia-200 via-white to-violet-200 bg-clip-text text-transparent">
              IoT, Software &amp; AI
            </span>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-violet-100/90 sm:text-lg">
            {PERSONAL_INFO.heroSubheading}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#6D5DF6] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-950/30 transition-all hover:bg-[#7D6FF8]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              Contact Me
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaushik S LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Kaushik S"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white/90 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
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
            className="orbit-3d pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full border border-fuchsia-500/25"
          />
          <TiltCard className="glass-panel relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-slate-900/10">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
                <Terminal className="h-3.5 w-3.5 text-violet-600" />
                kaushik@iot-dev:~
              </div>
            </div>

            <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-200 sm:aspect-[4/4]">
                <img
                  src="/profile.jpg"
                  alt="Kaushik S"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white/80 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="truncate text-xs text-violet-600">
                    BCA (IoT) · Kristu Jayanti University
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-700">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs leading-relaxed">
              <div>
                <span className="text-violet-600">$</span>{' '}
                <span className="text-slate-800">cat profile.json</span>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-100/80 p-3.5 text-slate-700">
                <p>
                  <span className="text-fuchsia-600">"name"</span>:{' '}
                  <span className="text-emerald-700">"Kaushik S"</span>,
                </p>
                <p>
                  <span className="text-fuchsia-600">"degree"</span>:{' '}
                  <span className="text-emerald-700">"BCA (IoT)"</span>,
                </p>
                <p>
                  <span className="text-fuchsia-600">"focus"</span>: [
                  <span className="text-violet-700">"ESP32"</span>,{' '}
                  <span className="text-violet-700">"Python"</span>,{' '}
                  <span className="text-violet-700">"React"</span>,{' '}
                  <span className="text-violet-700">"AI/MCP"</span>],
                </p>
                <p>
                  <span className="text-fuchsia-600">"strengths"</span>:{' '}
                  <span className="text-emerald-700">"Debugging &amp; Root Cause Analysis"</span>
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-violet-500/5 px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-violet-700">
                  <Cpu className="h-4 w-4" />
                  <span>Hardware ↔ Software Bridge</span>
                </div>
                <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[10px] text-violet-700">
                  ACTIVE
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* Bottom-right "Scroll down & discover" frosted badge */}
      <a
        href="#about"
        className="mt-8 mr-6 ml-auto hidden w-fit items-center gap-3 rounded-xl border border-white/25 bg-indigo-500/40 px-4 py-3 text-xs font-medium text-white shadow-lg backdrop-blur-md transition-all hover:bg-indigo-500/55 sm:flex lg:mr-12"
      >
        <span>
          Scroll down
          <br />
          &amp; discover
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
