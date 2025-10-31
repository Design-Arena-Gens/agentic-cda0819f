import {
  ArrowTrendingUpIcon,
  EnvelopeIcon,
  MapPinIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import { learners, courses } from "@/data/mock-data";

export function LearnerDirectory() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
            Learners
          </p>
          <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
            Active cohort roster
          </h3>
        </div>
        <button className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-sky-600 transition hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10">
          Sync HRIS
        </button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {learners.map((learner) => (
          <div
            key={learner.id}
            className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg dark:border-white/10 dark:bg-zinc-950/70"
          >
            <div className="flex items-center gap-3">
              <div className="size-12 overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={learner.avatar}
                  alt={learner.name}
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {learner.name}
                </p>
                <p className="text-xs text-zinc-500">{learner.email}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">
              <p className="font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Programs
              </p>
              <ul className="mt-2 space-y-1">
                {learner.enrolledCourses.map((courseId) => {
                  const course = courses.find((c) => c.id === courseId);
                  if (!course) return null;
                  return (
                    <li key={course.id} className="flex items-center gap-2">
                      <TrophyIcon className="size-4 text-amber-400" />
                      <span>{course.title}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-3 grid gap-2 text-xs text-zinc-500">
              {learner.progress.map((progress) => {
                const course = courses.find((c) => c.id === progress.courseId);
                if (!course) return null;
                return (
                  <div
                    key={progress.courseId}
                    className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-100"
                  >
                    <div className="flex items-center justify-between">
                      <span>{course.title}</span>
                      <span>{progress.overallProgress}%</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-emerald-500/20">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${progress.overallProgress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] uppercase tracking-wide">
                      SCORM {progress.scormStatus} •{" "}
                      {progress.completedLessons.length} lessons completed
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
              <span className="inline-flex items-center gap-1">
                <ArrowTrendingUpIcon className="size-4" />
                Growth sprint in progress
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPinIcon className="size-4" />
                Remote
              </span>
            </div>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 transition hover:border-sky-200 hover:text-sky-600 dark:border-white/10">
              <EnvelopeIcon className="size-4" />
              Send learner nudge
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
