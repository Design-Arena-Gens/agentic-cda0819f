'use client';

import { useCallback, useMemo, useState } from "react";
import { Switch } from "@headlessui/react";
import {
  AdjustmentsHorizontalIcon,
  CloudArrowUpIcon,
  DocumentDuplicateIcon,
  EllipsisHorizontalIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useDropzone } from "react-dropzone";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import {
  courses as initialCourses,
  learners,
} from "@/data/mock-data";
import type {
  Course,
  CourseAsset,
  Lesson,
  Module,
  UserRole,
} from "@/types";

interface CourseManagementProps {
  role: UserRole;
}

type CourseDraft = Course;

const difficultyOptions: Course["difficulty"][] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

const lessonTypeIcons: Record<Lesson["type"], string> = {
  video: "🎬",
  scorm: "📦",
  pdf: "📄",
  quiz: "📝",
  assignment: "📌",
  live: "🕑",
};

const formatBytes = (bytes: number) => {
  const sizes = ["B", "KB", "MB", "GB"];
  if (bytes === 0) return "0 B";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** i).toFixed(1)} ${sizes[i]}`;
};

function SortableItem<T extends { id: string }>({
  item,
  children,
}: {
  item: T;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export function CourseManagement({ role }: CourseManagementProps) {
  const [courseDrafts, setCourseDrafts] = useState<CourseDraft[]>(
    () =>
      initialCourses.map((course) => ({
        ...course,
        modules: course.modules.map((module) => ({
          ...module,
          lessons: module.lessons.map((lesson) => ({ ...lesson })),
        })),
        assets: course.assets.map((asset) => ({ ...asset })),
      })),
  );
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(
    courseDrafts[0]?.id ?? null,
  );
  const [isPublishing, setIsPublishing] = useState(false);
  const [showOnlyPublished, setShowOnlyPublished] = useState(false);

  const selectedCourse = useMemo(
    () => courseDrafts.find((course) => course.id === selectedCourseId) ?? null,
    [courseDrafts, selectedCourseId],
  );

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const updateCourse = useCallback(
    (courseId: string, updater: (course: CourseDraft) => CourseDraft) => {
      setCourseDrafts((prev) =>
        prev.map((course) =>
          course.id === courseId ? updater({ ...course }) : course,
        ),
      );
    },
    [],
  );

  const addModule = () => {
    if (!selectedCourse) return;
    const newModule: Module = {
      id: crypto.randomUUID(),
      title: "New Module",
      description: "Describe the learning outcomes for learners.",
      lessons: [],
    };
    updateCourse(selectedCourse.id, (course) => ({
      ...course,
      modules: [...course.modules, newModule],
    }));
  };

  const addLesson = (moduleId: string) => {
    if (!selectedCourse) return;
    const newLesson: Lesson = {
      id: crypto.randomUUID(),
      title: "Untitled Lesson",
      type: "video",
      duration: 10,
      resources: [],
    };
    updateCourse(selectedCourse.id, (course) => ({
      ...course,
      modules: course.modules.map((module) =>
        module.id === moduleId
          ? { ...module, lessons: [...module.lessons, newLesson] }
          : module,
      ),
    }));
  };

  const duplicateCourse = (courseId: string) => {
    const existing = courseDrafts.find((course) => course.id === courseId);
    if (!existing) return;
    const duplicated: CourseDraft = {
      ...structuredClone(existing),
      id: crypto.randomUUID(),
      title: `${existing.title} (Copy)`,
      status: "Draft",
      lastUpdated: new Date().toISOString(),
    };
    setCourseDrafts((prev) => [duplicated, ...prev]);
    setSelectedCourseId(duplicated.id);
  };

  const createBlankCourse = () => {
    const newCourse: CourseDraft = {
      id: crypto.randomUUID(),
      title: "New Course",
      description:
        "Define a compelling learning promise and outline your outcomes.",
      duration: 1,
      difficulty: "Beginner",
      tags: ["New"],
      thumbnail: "https://images.unsplash.com/photo-1529488115304-98c5c19b8f86",
      modules: [],
      status: "Draft",
      pricingModel: "Free",
      price: undefined,
      revenueToDate: 0,
      enrollments: 0,
      completionRate: 0,
      lastUpdated: new Date().toISOString(),
      createdBy: "You",
      assets: [],
    };
    setCourseDrafts((prev) => [newCourse, ...prev]);
    setSelectedCourseId(newCourse.id);
  };

  const deleteCourse = (courseId: string) => {
    setCourseDrafts((prev) => prev.filter((course) => course.id !== courseId));
    if (selectedCourseId === courseId) {
      setSelectedCourseId(null);
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (!selectedCourse) return;
      const newAssets: CourseAsset[] = acceptedFiles.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        type: (() => {
          if (file.name.match(/\.zip$/i)) return "zip";
          if (file.name.match(/\.pdf$/i)) return "pdf";
          if (file.name.match(/\.(mp4|mov|webm)$/i)) return "video";
          if (file.name.match(/\.scorm/i)) return "scorm";
          if (file.name.match(/\.(pptx?|key)$/i)) return "slides";
          return "image";
        })(),
        uploadedAt: new Date().toISOString(),
      }));
      updateCourse(selectedCourse.id, (course) => ({
        ...course,
        assets: [...course.assets, ...newAssets],
      }));
    },
    [selectedCourse, updateCourse],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/zip": [".zip"],
      "application/pdf": [".pdf"],
      "application/vnd.ms-powerpoint": [".ppt", ".pptx"],
      "application/vnd.openxmlformats-officedocument.presentationml.presentation":
        [".pptx"],
      "application/x-scorm": [".scorm", ".zip"],
      "video/mp4": [".mp4"],
      "video/webm": [".webm"],
      "video/quicktime": [".mov"],
    },
  });

  const handleModuleDragEnd = (event: DragEndEvent) => {
    if (!selectedCourse) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    updateCourse(selectedCourse.id, (course) => {
      const oldIndex = course.modules.findIndex((m) => m.id === active.id);
      const newIndex = course.modules.findIndex((m) => m.id === over.id);
      if (oldIndex < 0 || newIndex < 0) return course;
      return {
        ...course,
        modules: arrayMove(course.modules, oldIndex, newIndex),
      };
    });
  };

  const handleLessonDragEnd = (
    moduleId: string,
    event: DragEndEvent,
  ) => {
    if (!selectedCourse) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    updateCourse(selectedCourse.id, (course) => {
      const modules = course.modules.map((module) => {
        if (module.id !== moduleId) return module;
        const oldIndex = module.lessons.findIndex(
          (lesson) => lesson.id === active.id,
        );
        const newIndex = module.lessons.findIndex(
          (lesson) => lesson.id === over.id,
        );
        if (oldIndex < 0 || newIndex < 0) return module;
        return {
          ...module,
          lessons: arrayMove(module.lessons, oldIndex, newIndex),
        };
      });
      return { ...course, modules };
    });
  };

  const editable = role !== "Student";

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="w-full lg:w-1/3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Course library
              </p>
              <h2 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
                Manage programs
              </h2>
            </div>
            {editable && (
              <button
                onClick={createBlankCourse}
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-3 py-2 text-sm font-medium text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600"
              >
                <PlusIcon className="size-4" />
                New course
              </button>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3 text-xs text-zinc-600 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-300">
            <span>{courseDrafts.length} total courses</span>
            <Switch
              checked={showOnlyPublished}
              onChange={setShowOnlyPublished}
              className={clsx(
                "relative inline-flex h-6 w-12 items-center rounded-full border transition",
                showOnlyPublished
                  ? "border-emerald-300 bg-emerald-500/90"
                  : "border-zinc-300 bg-white",
              )}
            >
              <span
                className={clsx(
                  "inline-block size-5 transform rounded-full bg-white shadow transition",
                  showOnlyPublished ? "translate-x-6" : "translate-x-1",
                )}
              />
            </Switch>
          </div>

          <div className="mt-4 space-y-3">
            {courseDrafts
              .filter((course) =>
                showOnlyPublished ? course.status === "Published" : true,
              )
              .map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedCourseId(course.id)}
                  className={clsx(
                    "group relative w-full rounded-2xl border px-4 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-lg",
                    course.id === selectedCourseId
                      ? "border-sky-300 bg-sky-50/70 shadow-sky-200/40 dark:border-sky-500/40 dark:bg-sky-500/10"
                      : "border-zinc-200 bg-white/90 shadow-sm dark:border-white/10 dark:bg-zinc-950/70",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {course.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        {course.modules.length} modules • {course.duration} wk
                      </p>
                    </div>
                    <span
                      className={clsx(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                        course.status === "Published"
                          ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300"
                          : "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300",
                      )}
                    >
                      {course.status}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <span>Enrollments {course.enrollments}</span>
                    <div className="flex items-center gap-2">
                      <span>Completion {course.completionRate}%</span>
                      <button
                        type="button"
                        className="hidden rounded-full border border-transparent p-1 text-zinc-400 transition group-hover:border-zinc-200 group-hover:text-zinc-600 dark:group-hover:border-white/10 dark:group-hover:text-zinc-200"
                        onClick={(event) => {
                          event.stopPropagation();
                          duplicateCourse(course.id);
                        }}
                      >
                        <DocumentDuplicateIcon className="size-4" />
                      </button>
                      {editable && (
                        <button
                          type="button"
                          className="hidden rounded-full border border-transparent p-1 text-rose-400 transition group-hover:border-rose-200 group-hover:text-rose-500 dark:group-hover:border-rose-500/30 dark:group-hover:text-rose-300"
                          onClick={(event) => {
                            event.stopPropagation();
                            deleteCourse(course.id);
                          }}
                        >
                          <TrashIcon className="size-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </button>
              ))}
          </div>
        </div>

        <div className="h-full w-full rounded-3xl border border-zinc-200 bg-white/90 p-6 shadow-inner dark:border-white/10 dark:bg-zinc-950/70 lg:w-2/3">
          {selectedCourse ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white">
                    {selectedCourse.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-zinc-500">
                    {selectedCourse.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 dark:bg-zinc-800">
                      {selectedCourse.difficulty}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 dark:bg-zinc-800">
                      {selectedCourse.duration} week program
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 dark:bg-zinc-800">
                      {selectedCourse.tags.join(" • ")}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {editable && (
                    <button
                      onClick={() => {
                        setIsPublishing(true);
                        setTimeout(() => setIsPublishing(false), 1600);
                      }}
                      className={clsx(
                        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                        selectedCourse.status === "Published"
                          ? "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900"
                          : "bg-emerald-500 text-white shadow-md shadow-emerald-500/40 hover:bg-emerald-600",
                      )}
                    >
                      <CloudArrowUpIcon className="size-4" />
                      {selectedCourse.status === "Published"
                        ? "Republish"
                        : "Publish"}
                    </button>
                  )}
                  <span className="text-xs text-zinc-400">
                    Updated {new Date(selectedCourse.lastUpdated).toDateString()}
                  </span>
                </div>
              </div>

              {editable && (
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Course title
                    <input
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      value={selectedCourse.title}
                      onChange={(event) =>
                        updateCourse(selectedCourse.id, (course) => ({
                          ...course,
                          title: event.target.value,
                        }))
                      }
                    />
                  </label>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Difficulty
                    <select
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      value={selectedCourse.difficulty}
                      onChange={(event) =>
                        updateCourse(selectedCourse.id, (course) => ({
                          ...course,
                          difficulty: event.target.value as Course["difficulty"],
                        }))
                      }
                    >
                      {difficultyOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                  <label className="md:col-span-2">
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      Description
                    </span>
                    <textarea
                      rows={3}
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      value={selectedCourse.description}
                      onChange={(event) =>
                        updateCourse(selectedCourse.id, (course) => ({
                          ...course,
                          description: event.target.value,
                        }))
                      }
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-4 md:col-span-2">
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      Duration (weeks)
                      <input
                        type="number"
                        min={1}
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                        value={selectedCourse.duration}
                        onChange={(event) =>
                          updateCourse(selectedCourse.id, (course) => ({
                            ...course,
                            duration: Number(event.target.value),
                          }))
                        }
                      />
                    </label>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      Pricing
                      <select
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                        value={selectedCourse.pricingModel}
                        onChange={(event) =>
                          updateCourse(selectedCourse.id, (course) => ({
                            ...course,
                            pricingModel: event.target
                              .value as Course["pricingModel"],
                          }))
                        }
                      >
                        <option value="Free">Free</option>
                        <option value="Paid">Paid</option>
                      </select>
                    </label>
                    {selectedCourse.pricingModel === "Paid" && (
                      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                        Course price (USD)
                        <input
                          type="number"
                          min={1}
                          className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                          value={selectedCourse.price ?? ""}
                          onChange={(event) =>
                            updateCourse(selectedCourse.id, (course) => ({
                              ...course,
                              price: Number(event.target.value),
                            }))
                          }
                        />
                      </label>
                    )}
                  </div>
                  <label className="md:col-span-2">
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      Tags (comma separated)
                    </span>
                    <input
                      className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      value={selectedCourse.tags.join(", ")}
                      onChange={(event) =>
                        updateCourse(selectedCourse.id, (course) => ({
                          ...course,
                          tags: event.target.value
                            .split(",")
                            .map((tag) => tag.trim())
                            .filter(Boolean),
                        }))
                      }
                    />
                  </label>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
                    Learning path
                  </h4>
                  {editable && (
                    <button
                      onClick={addModule}
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-zinc-900"
                    >
                      <PlusIcon className="size-4" />
                      Add module
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-4">
                  <DndContext sensors={sensors} onDragEnd={handleModuleDragEnd}>
                    <SortableContext
                      items={selectedCourse.modules}
                      strategy={verticalListSortingStrategy}
                    >
                      {selectedCourse.modules.map((module, moduleIndex) => (
                        <SortableItem key={module.id} item={module}>
                          <div className="rounded-3xl border border-sky-500/20 bg-sky-500/5 p-4 transition hover:border-sky-500/40 dark:border-sky-500/20 dark:bg-sky-500/10">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-500">
                                  Module {moduleIndex + 1}
                                </p>
                                <h5 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
                                  {module.title}
                                </h5>
                                <p className="mt-1 text-sm text-zinc-500">
                                  {module.description}
                                </p>
                              </div>
                              {editable && (
                                <button className="rounded-full border border-transparent p-2 text-zinc-400 transition hover:border-zinc-200 hover:text-zinc-700 dark:hover:border-white/10 dark:hover:text-white">
                                  <EllipsisHorizontalIcon className="size-5" />
                                </button>
                              )}
                            </div>

                            <div className="mt-4 rounded-2xl border border-white/40 bg-white/70 p-3 shadow-sm dark:border-white/10 dark:bg-zinc-950/60">
                              <DndContext
                                sensors={sensors}
                                onDragEnd={(event) =>
                                  handleLessonDragEnd(module.id, event)
                                }
                              >
                                <SortableContext
                                  items={module.lessons}
                                  strategy={verticalListSortingStrategy}
                                >
                                  <div className="space-y-3">
                                    {module.lessons.map((lesson, index) => (
                                      <SortableItem
                                        key={lesson.id}
                                        item={lesson}
                                      >
                                        <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-zinc-900">
                                          <div>
                                            <div className="flex items-center gap-2">
                                              <span className="text-lg">
                                                {lessonTypeIcons[lesson.type]}
                                              </span>
                                              <span className="font-semibold text-zinc-800 dark:text-white">
                                                Lesson {index + 1}:{" "}
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <p className="text-xs text-zinc-500">
                                              {lesson.duration} min •{" "}
                                              {lesson.type.toUpperCase()}
                                            </p>
                                          </div>
                                          {editable && (
                                            <div className="flex items-center gap-2">
                                              <button className="rounded-full border border-transparent p-2 text-zinc-400 transition hover:border-zinc-200 hover:text-zinc-600 dark:hover:border-white/10 dark:hover:text-white">
                                                <AdjustmentsHorizontalIcon className="size-4" />
                                              </button>
                                            </div>
                                          )}
                                        </div>
                                      </SortableItem>
                                    ))}
                                  </div>
                                </SortableContext>
                              </DndContext>
                              {editable && (
                                <button
                                  className="mt-3 inline-flex items-center gap-2 rounded-xl border border-dashed border-zinc-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:hover:border-sky-500/40"
                                  onClick={() => addLesson(module.id)}
                                >
                                  <PlusIcon className="size-4" />
                                  Add lesson
                                </button>
                              )}
                            </div>
                          </div>
                        </SortableItem>
                      ))}
                    </SortableContext>
                  </DndContext>
                  {selectedCourse.modules.length === 0 && (
                    <div className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center text-sm text-zinc-500 dark:border-white/10 dark:bg-zinc-950/60">
                      Drag and drop files or add modules to craft your learning
                      journey.
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
                  Content library
                </h4>
                <div
                  {...getRootProps()}
                  className={clsx(
                    "mt-3 flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-sky-300/60 p-8 text-center transition",
                    isDragActive
                      ? "bg-sky-500/10 text-sky-600"
                      : "bg-sky-500/5 text-sky-500/90 dark:bg-sky-500/10",
                  )}
                >
                  <input {...getInputProps()} />
                  <CloudArrowUpIcon className="size-10" />
                  <div>
                    <p className="text-sm font-semibold">
                      Drop SCORM, video, PDF, slides, or ZIP files
                    </p>
                    <p className="text-xs text-sky-700/80">
                      Drag to reorder or attach to lessons. Resume states
                      tracked automatically.
                    </p>
                  </div>
                </div>
                {selectedCourse.assets.length > 0 && (
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {selectedCourse.assets.map((asset) => (
                      <div
                        key={asset.id}
                        className="rounded-2xl border border-sky-500/30 bg-white/80 p-4 text-sm shadow-sm dark:border-sky-500/20 dark:bg-zinc-950/70"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-zinc-800 dark:text-white">
                              {asset.name}
                            </p>
                            <p className="text-xs text-zinc-500">
                              {asset.type.toUpperCase()} •{" "}
                              {formatBytes(asset.size)}
                            </p>
                          </div>
                          <span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-600">
                            Ready
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                          <span>
                            Uploaded{" "}
                            {new Date(asset.uploadedAt).toLocaleDateString()}
                          </span>
                          <span>
                            Attached to{" "}
                            {
                              learners.filter((learner) =>
                                learner.progress.some(
                                  (progress) => progress.courseId === selectedCourse.id,
                                ),
                              ).length
                            }{" "}
                            learners
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {isPublishing && (
                <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-sm text-emerald-600 shadow-inner dark:border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-200">
                  Publishing course and syncing SCORM manifests. Learners will
                  automatically resume where they left off.
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-zinc-500">
              <p>Select a course to configure structure, content, and pricing.</p>
              {editable && (
                <button
                  onClick={createBlankCourse}
                  className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-sky-600 shadow-sm transition hover:bg-sky-50"
                >
                  <PlusIcon className="size-4" />
                  Start new course
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
