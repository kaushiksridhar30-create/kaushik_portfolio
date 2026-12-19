import { Bug, Code, Cpu, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  hardware: Cpu,
  programming: Code,
  frameworks: Layers,
  testing: Bug,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
            Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Tools, Languages &amp; Hardware Stack
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Core technologies I use across embedded systems, full-stack development,
            and systematic hardware/software debugging.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            return (
              <TiltCard
                key={category.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{category.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-violet-500/35 hover:text-slate-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
