'use client';

import { useMemo, useState } from "react";
import {
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  PlayCircleIcon,
  PresentationChartLineIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import { courses, learners } from "@/data/mock-data";
import type { Course, Lesson, UserRole } from "@/types";

const playbackSources: Record<Lesson["type"], string | undefined> = {
  video: "https://storage.googleapis.com/coverr-main/mp4/Footboys.mp4",
  scorm: undefined,
  pdf: "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
  quiz: undefined,
  assignment: undefined,
  live: undefined,
};

interface CoursePlayerProps {
  role: UserRole;
}

const learner = learners[0];

export function CoursePlayer({ role }: CoursePlayerProps) {
  const [activeCourseId, setActiveCourseId] = useState<string>(courses[0].id);
  const [activeModuleId, setActiveModuleId] = useState<string>(
    courses[0].modules[0]?.id ?? "",
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    courses[0].modules[0]?.lessons[0]?.id ?? "",
  );
  const [activeTab, setActiveTab] = useState<"content" | "resources" | "notes" | "assessments">("content");

  const activeCourse = useMemo(
    () => courses.find((course) => course.id === activeCourseId) as Course,
    [activeCourseId],
  );

  const activeModule = useMemo(
    () =>
      activeCourse.modules.find((module) => module.id === activeModuleId) ??
      activeCourse.modules[0],
    [activeCourse, activeModuleId],
  );

  const activeLesson = useMemo(
    () =>
      activeModule?.lessons.find((lesson) => lesson.id === activeLessonId) ??
      activeModule?.lessons[0],
    [activeModule, activeLessonId],
  );

  const learnerProgress = learner.progress.find(
    (progress) => progress.courseId === activeCourse.id,
  );

  const completion =
    typeof window !== "undefined"
      ? Number(
          ((learnerProgress?.completedLessons.length ?? 0) /
            activeCourse.modules.reduce((total, module) => total + module.lessons.length, 0)) *
            100,
        ).toFixed(0)
      : "0";

  return (
    <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
      <aside className="rounded-2xl border border-zinc-200 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/80">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Course player
          </h2>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
            {completion}% complete
          </span>
        </div>
        <select
          className="mt-3 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
          value={activeCourseId}
          onChange={(event) => {
            setActiveCourseId(event.target.value);
            const course = courses.find((c) => c.id === event.target.value);
            if (!course) return;
            const module = course.modules[0];
            setActiveModuleId(module?.id ?? "");
            setActiveLessonId(module?.lessons[0]?.id ?? "");
          }}
        >
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>

        <div className="mt-5 space-y-4">
          {activeCourse.modules.map((module, moduleIndex) => (
            <div key={module.id} className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-3 dark:border-sky-500/20 dark:bg-sky-500/10">
              <button
                className="flex w-full items-start justify-between text-left"
                onClick={() => setActiveModuleId(module.id)}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-500">
                    Module {moduleIndex + 1}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                    {module.title}
                  </p>
                </div>
                <ChevronRightIcon
                  className={clsx(
                    "size-4 text-sky-500 transition",
                    module.id === activeModuleId && "rotate-90",
                  )}
                />
              </button>
              {module.id === activeModuleId && (
                <div className="mt-3 space-y-2 text-sm">
                  {module.lessons.map((lesson) => {
                    const completed = learnerProgress?.completedLessons.includes(
                      lesson.id,
                    );
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={clsx(
                          "flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition",
                          lesson.id === activeLessonId
                            ? "border-sky-500 bg-white text-sky-600 shadow-sm dark:border-sky-500/70 dark:bg-zinc-950"
                            : "border-transparent bg-transparent text-zinc-600 hover:border-sky-100 hover:bg-white hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-950/70",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <PlayCircleIcon className="size-4" />
                          {lesson.title}
                        </span>
                        <span className="flex items-center gap-1 text-xs">
                          {completed ? (
                            <CheckCircleIcon className="size-4 text-emerald-500" />
                          ) : (
                            <ClockIcon className="size-4 text-zinc-400" />
                          )}
                          {lesson.duration}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      <div className="rounded-2xl border border-zinc-200 bg-white/90 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
        <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-black/90">
          {activeLesson?.type === "video" && (
            <video
              key={activeLesson.id}
              controls
              poster={activeCourse.thumbnail}
              className="size-full object-cover"
            >
              <source src={playbackSources.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}
          {activeLesson?.type === "pdf" && (
            <iframe
              title="Interactive PDF"
              src={`${playbackSources.pdf}#toolbar=0`}
              className="size-full"
            />
          )}
          {activeLesson?.type === "scorm" && (
            <div className="flex size-full flex-col items-center justify-center gap-6 bg-gradient-to-br from-sky-950 via-sky-900 to-sky-700 p-12 text-sky-100">
              <PresentationChartLineIcon className="size-12 text-white" />
              <h3 className="text-2xl font-semibold">
                SCORM experience launched in overlay
              </h3>
              <div className="w-full max-w-md rounded-full bg-white/20 p-1">
                <div
                  className="h-2 rounded-full bg-emerald-400 transition-all"
                  style={{ width: `${learnerProgress?.overallProgress ?? 0}%` }}
                />
              </div>
              <p className="max-w-xl text-center text-sm text-sky-100/80">
                Progress saved after every interaction. Learners can resume even
                if they close the module. SCORM 1.2 and 2004 sequencing supported.
              </p>
            </div>
          )}
          {!["video", "pdf", "scorm"].includes(activeLesson?.type ?? "") && (
            <div className="flex size-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
              <ClipboardDocumentCheckIcon className="size-10 text-amber-300" />
              <h3 className="text-xl font-semibold">
                {activeLesson?.title ?? "Interactive activity"}
              </h3>
              <p className="text-sm text-zinc-200">
                Capture evidence of learning with auto-scored quizzes and rubrics.
              </p>
            </div>
          )}
          <div className="absolute bottom-4 left-4 rounded-full bg-black/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white backdrop-blur">
            {activeLesson?.type.toUpperCase()}
          </div>
        </div>
        <div className="grid gap-6 p-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-600">
                Lesson details
              </span>
              <p className="text-xs text-zinc-500">
                {activeLesson?.duration} minute learning sprint
              </p>
            </div>
            <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-white">
              {activeLesson?.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Equip learners with actionable frameworks, reflections, and
              real-world simulations. Completion triggers automations for cohort
              nudges and credentialing workflows.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              <span>Facilitator: {activeCourse.createdBy}</span>
              <span>Difficulty: {activeCourse.difficulty}</span>
              <span>Enrollments: {activeCourse.enrollments}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <button
                type="button"
                onClick={() => setActiveTab("content")}
                className={clsx(
                  "rounded-full border px-4 py-2 font-medium transition",
                  activeTab === "content"
                    ? "border-sky-500 bg-sky-500/10 text-sky-600"
                    : "border-zinc-200 text-zinc-500 hover:border-sky-200 hover:text-sky-600 dark:border-white/10",
                )}
              >
                Content
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("resources")}
                className={clsx(
                  "rounded-full border px-4 py-2 font-medium transition",
                  activeTab === "resources"
                    ? "border-sky-500 bg-sky-500/10 text-sky-600"
                    : "border-zinc-200 text-zinc-500 hover:border-sky-200 hover:text-sky-600 dark:border-white/10",
                )}
              >
                Resources
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("notes")}
                className={clsx(
                  "rounded-full border px-4 py-2 font-medium transition",
                  activeTab === "notes"
                    ? "border-sky-500 bg-sky-500/10 text-sky-600"
                    : "border-zinc-200 text-zinc-500 hover:border-sky-200 hover:text-sky-600 dark:border-white/10",
                )}
              >
                Notes & chat
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("assessments")}
                className={clsx(
                  "rounded-full border px-4 py-2 font-medium transition",
                  activeTab === "assessments"
                    ? "border-sky-500 bg-sky-500/10 text-sky-600"
                    : "border-zinc-200 text-zinc-500 hover:border-sky-200 hover:text-sky-600 dark:border-white/10",
                )}
              >
                Assessments
              </button>
            </div>

            {activeTab === "content" && (
              <div className="mt-6 space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-white/10 dark:bg-zinc-950">
                <h4 className="font-semibold text-zinc-900 dark:text-white">
                  Interactive transcript
                </h4>
                <div className="space-y-2 text-zinc-600 dark:text-zinc-300">
                  <p>
                    00:02 — Welcome back to this coaching sprint. Today we
                    explore how to build psychological safety during feedback
                    conversations.
                  </p>
                  <p>
                    05:18 — Watch the simulation, then submit your coaching
                    debrief. The SCORM module will checkpoint at each reflection.
                  </p>
                </div>
              </div>
            )}
            {activeTab === "resources" && (
              <div className="mt-6 space-y-3 text-sm">
                {activeCourse.assets.map((asset) => (
                  <div
                    key={asset.id}
                    className="flex items-center justify-between rounded-2xl border border-sky-500/20 bg-sky-500/5 px-4 py-3 text-sm font-medium text-sky-700 dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-200"
                  >
                    <span>{asset.name}</span>
                    <span>{asset.type.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "notes" && (
              <div className="mt-6 space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-white">
                  <ChatBubbleLeftRightIcon className="size-4" />
                  Cohort discussion
                </div>
                <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <p>
                    Jordan Martinez · “I bookmarked the SCORM checkpoint on
                    coaching presence. Shared my notes with the sales enablement
                    team.”
                  </p>
                  <p>
                    Priya Singh · “Requesting peer feedback in the live lab. Added
                    my reflections to the shared workspace.”
                  </p>
                </div>
              </div>
            )}
            {activeTab === "assessments" && (
              <div className="mt-6 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Adaptive quiz unlocked
                  </p>
                  <p className="text-xs">
                    Passing score 80%. Attempts allowed: 3. Auto-sync to LMS
                    gradebook and Salesforce.
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-white/10 dark:bg-zinc-950">
                  <p className="font-semibold text-zinc-700 dark:text-zinc-200">
                    Submission checklist
                  </p>
                  <ul className="mt-2 space-y-2">
                    <li>✔ Upload coaching reflection template.</li>
                    <li>✔ Submit peer feedback.</li>
                    <li>□ Schedule mentor session (due Friday).</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
          <div className="space-y-4 text-sm">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
                Learner signals
              </p>
              <div className="mt-3 space-y-3 text-zinc-600 dark:text-zinc-300">
                <p>
                  {learner.name} resumed this module{" "}
                  {new Date(
                    learnerProgress?.lastAccessed ?? new Date(),
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                  .
                </p>
                <p>
                  SCORM resume state:{" "}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                    {learnerProgress?.scormStatus ?? "not-started"}
                  </span>
                </p>
                <p>Coaching lab score trending +6 points vs previous sprint.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-zinc-950">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
                Automations
              </p>
              <ul className="mt-3 space-y-3 text-zinc-600 dark:text-zinc-300">
                <li>
                  • Send nudge if SCORM {"<"} 50% by Thursday.
                </li>
                <li>• Grant badge “Coaching Catalyst” on completion.</li>
                <li>• Sync transcript highlights to Notion hub.</li>
              </ul>
              {role !== "Student" && (
                <button className="mt-4 w-full rounded-full border border-sky-200 bg-sky-50 py-2 text-xs font-semibold uppercase tracking-wide text-sky-600 transition hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10">
                  Configure workflow
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
