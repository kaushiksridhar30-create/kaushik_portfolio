import { Award, BookOpen, Maximize2, Trophy, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS, RESEARCH_AND_ACTIVITIES } from '../data/portfolioData';

const ACTIVITY_ICONS = {
  Research: BookOpen,
  Leadership: Users,
  'Hackathon & Challenge': Trophy,
};

export function ResearchAndCertifications() {
  const [activeCertificate, setActiveCertificate] = useState<(typeof CERTIFICATIONS)[number] | null>(null);

  useEffect(() => {
    if (!activeCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveCertificate(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCertificate]);

  return (
    <section id="research" className="border-b border-violet-300/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Research & Activities */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-white">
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
            <p className="font-mono text-xs uppercase tracking-widest text-white">
              Certifications
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Verified Courses
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  className="glass-panel glass-panel-hover group overflow-hidden rounded-xl text-left"
                  aria-label={`View ${cert.title} certificate`}
                >
                  <div className="relative aspect-[16/11] overflow-hidden border-b border-violet-300/20 bg-slate-950">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white opacity-0 shadow-lg backdrop-blur transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex items-start gap-3 p-4">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-500/25 bg-violet-500/10 text-violet-600">
                      <Award className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-slate-900">{cert.title}</h3>
                      {cert.issuer && (
                        <p className="mt-0.5 text-xs text-slate-600">{cert.issuer}</p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCertificate.title} certificate preview`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveCertificate(null);
          }}
        >
          <div className="relative max-h-[calc(100vh-2rem)] w-full max-w-5xl overflow-auto rounded-2xl border border-violet-300/30 bg-slate-950 p-2 shadow-2xl sm:p-3">
            <button
              type="button"
              onClick={() => setActiveCertificate(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/85 text-white shadow-lg backdrop-blur hover:bg-slate-800"
              aria-label="Close certificate preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeCertificate.image}
              alt={`${activeCertificate.title} certificate`}
              className="max-h-[calc(100vh-3rem)] w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
