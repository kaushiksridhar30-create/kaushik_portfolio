import { Cpu, Code2, Wrench } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const ICONS = [Cpu, Code2, Wrench];

export function About() {
  return (
    <section id="about" className="border-b border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
            About Me
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Combining Physical Hardware with Intelligent Software
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {PERSONAL_INFO.summary} I enjoy developing projects that combine physical
            hardware with software applications—taking ideas from breadboard prototypes
            and sensor calibration all the way to clean APIs, web dashboards, and AI
            integrations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <TiltCard
                key={item.title}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
