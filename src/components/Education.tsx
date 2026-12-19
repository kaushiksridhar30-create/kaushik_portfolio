import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="border-b border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
            Education
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Academic Background
          </h2>
        </div>

        <div className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-slate-200">
          {EDUCATION.map((item) => (
            <div key={item.id} className="relative pl-12">
              <div className="absolute top-1.5 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/30 bg-[#F4F1FA] text-violet-600">
                <GraduationCap className="h-4 w-4" />
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.institution}
                  </h3>
                  <span className="inline-flex w-fit items-center rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-0.5 font-mono text-xs text-violet-700">
                    {item.score}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-slate-700">{item.degree}</p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span>{item.period}</span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
