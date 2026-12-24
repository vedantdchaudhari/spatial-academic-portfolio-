import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookMarked, CheckCircle2, Compass, Quote } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import { RevealSection, TiltCard } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <PageHeader
        code="02"
        routePath="/about"
        title="About & Academic Profile"
        subtitle="Professional biography, institutional profile, core research expertise, competencies, and pedagogical philosophy."
        actions={
          <MagneticButton to="/career" variant="outline">
            <span>Career &amp; Education</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        }
      />

      {/* Biography + Academic Profile Spec Sheet */}
      <RevealSection className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
            <BookMarked className="h-4 w-4" />
            <span>Professional Biography</span>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {PROFILE_DATA.biography.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
          <div className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
            Academic Profile // Dossier
          </div>
          <dl className="divide-y divide-[var(--border-color)]">
            {PROFILE_DATA.academicProfile.map((entry) => (
              <div key={entry.label} className="py-3 first:pt-0 last:pb-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {entry.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </RevealSection>

      {/* Research Expertise with 3D Tilt Cards */}
      <RevealSection className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
              Domain Taxonomy
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              Research Expertise
            </h2>
          </div>
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-orange)] hover:underline"
          >
            <span>Inspect Knowledge Graph</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE_DATA.researchExpertise.map((area, idx) => (
            <TiltCard key={area.id} maxTilt={6} className="rounded-2xl">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-cobalt)]">
                <div>
                  <div className="mb-3 font-mono text-xs text-[var(--accent-orange)]">
                    AREA-0{idx + 1}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {area.summary}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {area.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </RevealSection>

      {/* Professional Competencies */}
      <RevealSection className="space-y-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
            Capabilities Matrix
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
            Professional Competencies
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE_DATA.competencies.map((group) => (
            <TiltCard key={group.category} maxTilt={4} className="rounded-2xl">
              <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <h3 className="mb-4 font-heading text-base font-bold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          ))}
        </div>
      </RevealSection>

      {/* Academic Philosophy */}
      <RevealSection className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
          <Compass className="h-4 w-4" />
          <span>Academic Philosophy</span>
        </div>

        <blockquote className="relative rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 sm:p-6">
          <Quote className="mb-2 h-6 w-6 text-[var(--accent-cobalt)] opacity-60" />
          <p className="font-heading text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-xl">
            {PROFILE_DATA.philosophy.quote}
          </p>
        </blockquote>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PROFILE_DATA.philosophy.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 p-5"
            >
              <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </RevealSection>
    </div>
  );
};
