import { Award, BookOpen, Trophy, Users } from 'lucide-react';
import { CERTIFICATIONS, RESEARCH_AND_ACTIVITIES } from '../data/portfolioData';

const ACTIVITY_ICONS = {
  Research: BookOpen,
  Leadership: Users,
  'Hackathon & Challenge': Trophy,
};

export function ResearchAndCertifications() {
  return (
    <section id="research" className="border-b border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Research & Activities */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
              Research &amp; Activities
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Publications, Leadership &amp; Hackathons
            </h2>

            <div className="mt-8 space-y-4">
              {RESEARCH_AND_ACTIVITIES.map((item) => {
                const Icon = ACTIVITY_ICONS[item.type];
                return (
                  <div
                    key={item.id}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/10 text-fuchsia-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-600">
                          {item.type}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
              Certifications
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Verified Courses
            </h2>

            <div className="mt-8 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel glass-panel-hover flex items-center gap-3.5 rounded-xl p-4"
                >
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-500/25 bg-violet-500/10 text-violet-600">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900">{cert.title}</h3>
                    {cert.issuer && (
                      <p className="text-xs text-slate-600">{cert.issuer}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
