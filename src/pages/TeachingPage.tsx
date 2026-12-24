import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Users,
} from 'lucide-react';
import { COURSES, MENTORSHIP_TRACKS, PROFILE_DATA } from '../data/portfolioData';
import { CourseLevel } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { RevealSection, TiltCard } from '../components/MotionPrimitives';

const LEVELS: { id: CourseLevel; label: string; badge: string }[] = [
  { id: 'UG', label: 'Undergraduate (UG)', badge: 'B.S. / Core' },
  { id: 'PG', label: 'Postgraduate (PG)', badge: 'Master’s / Seminar' },
  { id: 'Doctoral', label: 'Doctoral (Ph.D.)', badge: 'Colloquium' },
];

export const TeachingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [level, setLevel] = useState<CourseLevel>(() => {
    const param = searchParams.get('level');
    if (param === 'UG' || param === 'PG' || param === 'Doctoral') return param;
    return 'UG';
  });

  const levelCourses = useMemo(() => COURSES.filter((c) => c.level === level), [level]);

  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    const paramCourse = searchParams.get('course');
    if (paramCourse && COURSES.some((c) => c.id === paramCourse)) return paramCourse;
    return COURSES.find((c) => c.level === level)?.id ?? '';
  });

  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);

  useEffect(() => {
    const paramLevel = searchParams.get('level');
    const paramCourse = searchParams.get('course');
    if (paramLevel === 'UG' || paramLevel === 'PG' || paramLevel === 'Doctoral') {
      setLevel(paramLevel);
    }
    if (paramCourse && COURSES.some((c) => c.id === paramCourse)) {
      setSelectedCourseId(paramCourse);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!levelCourses.some((c) => c.id === selectedCourseId)) {
      setSelectedCourseId(levelCourses[0]?.id ?? '');
      setOpenModuleIdx(0);
    }
  }, [levelCourses, selectedCourseId]);

  const activeCourse = levelCourses.find((c) => c.id === selectedCourseId) ?? levelCourses[0];

  const handleSelectLevel = (next: CourseLevel) => {
    setLevel(next);
    const first = COURSES.find((c) => c.level === next);
    if (first) {
      setSelectedCourseId(first.id);
      setSearchParams({ level: next, course: first.id }, { replace: true });
    }
    setOpenModuleIdx(0);
  };

  return (
    <div className="space-y-12">
      <PageHeader
        code="07"
        routePath="/teaching"
        title="Teaching & Mentorship"
        subtitle="Undergraduate, Postgraduate, and Doctoral coursework with interactive syllabus panels, learning outcomes, and advising tracks."
      />

      {/* Animated UG / PG / Doctoral Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Course level tabs"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1"
        >
          {LEVELS.map((tab) => {
            const active = level === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectLevel(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="teaching-level-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-orange)] shadow-sm"
                  />
                )}
                <GraduationCap className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {levelCourses.length} course(s) in {level} curriculum
        </span>
      </div>

      {/* Course Selector + Interactive Syllabus Panel */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          {levelCourses.map((course) => {
            const selected = activeCourse?.id === course.id;
            return (
              <motion.button
                key={course.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setSelectedCourseId(course.id);
                  setOpenModuleIdx(0);
                  setSearchParams({ level, course: course.id }, { replace: true });
                }}
                className={`w-full rounded-2xl border p-5 text-left transition-all ${
                  selected
                    ? 'border-[var(--accent-cobalt)] bg-[var(--bg-surface)] shadow-md'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)]/60 hover:border-[var(--accent-cobalt)]/60'
                }`}
              >
                <div className="mb-2 flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[var(--accent-orange)]">{course.code}</span>
                  <span className="text-[var(--text-muted)]">{course.credits}</span>
                </div>
                <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">
                  {course.title}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">{course.term}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeCourse && (
            <motion.div
              key={activeCourse.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-8"
            >
              <div className="border-b border-[var(--border-color)] pb-5">
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded bg-[var(--accent-cobalt)]/15 px-2.5 py-0.5 text-[var(--accent-cobalt)]">
                    {activeCourse.level} Level
                  </span>
                  <span className="text-[var(--accent-orange)]">{activeCourse.code}</span>
                  <span className="text-[var(--text-muted)]">• {activeCourse.term}</span>
                  <span className="text-[var(--text-muted)]">• {activeCourse.credits}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {activeCourse.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  Prerequisites: {activeCourse.prerequisites}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeCourse.overview}
                </p>
              </div>

              {/* Learning Outcomes */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10B981]">
                  <BookOpenCheck className="h-4 w-4" />
                  <span>Learning Outcomes</span>
                </div>
                <ul className="space-y-2">
                  {activeCourse.learningOutcomes.map((outcome, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Smooth Accordion Syllabus Panels */}
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-cobalt)]">
                  Interactive Syllabus Modules
                </div>
                <div className="space-y-2.5">
                  {activeCourse.syllabusModules.map((mod, idx) => {
                    const isOpen = openModuleIdx === idx;
                    return (
                      <div
                        key={mod.module}
                        className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenModuleIdx(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[var(--bg-secondary)]/60"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-bold text-[var(--accent-orange)]">
                              {mod.module}
                            </span>
                            <span className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                              {mod.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden border-t border-[var(--border-color)]"
                            >
                              <div className="px-4 py-3">
                                <ul className="flex flex-wrap gap-2">
                                  {mod.topics.map((topic) => (
                                    <li
                                      key={topic}
                                      className="rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                                    >
                                      {topic}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mentorship Information with 3D Tilt Cards */}
      <RevealSection className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
              <Users className="h-4 w-4" />
              <span>Student Advising &amp; Supervision</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
              Mentorship Tracks
            </h2>
          </div>
          <Link
            to="/contact"
            className="font-mono text-xs text-[var(--accent-cobalt)] hover:underline"
          >
            Office Hours: {PROFILE_DATA.officeHours} →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {MENTORSHIP_TRACKS.map((track) => (
            <TiltCard key={track.id} maxTilt={5} className="rounded-2xl">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
                <div>
                  <span className="inline-block rounded bg-[var(--accent-cobalt)]/15 px-2.5 py-0.5 font-mono text-xs text-[var(--accent-cobalt)]">
                    {track.level}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[var(--text-primary)]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {track.focus}
                  </p>
                </div>
                <p className="mt-4 border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                  {track.expectations}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </RevealSection>
    </div>
  );
};
