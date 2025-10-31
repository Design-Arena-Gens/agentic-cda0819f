'use client';

import { useMemo, useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { DashboardOverview } from "@/components/dashboard-overview";
import { CourseManagement } from "@/components/course-management";
import { CoursePlayer } from "@/components/course-player";
import { EngagementInsights } from "@/components/engagement-insights";
import { LearnerDirectory } from "@/components/learner-directory";
import { StatCard } from "@/components/ui/stat-card";
import { activities, courses, learners } from "@/data/mock-data";
import type { UserRole } from "@/types";

const insights = [
  {
    title: "Automation health",
    value: "24 workflows",
    changeLabel: "active",
    changeValue: "6 queued for review",
    accent: "primary" as const,
  },
  {
    title: "Enterprise accounts",
    value: "18 cohorts",
    changeLabel: "renewal",
    changeValue: "92% retention",
    accent: "success" as const,
  },
  {
    title: "Team tasks",
    value: "12 open",
    changeLabel: "due this week",
    changeValue: "Coach check-ins",
    accent: "neutral" as const,
  },
];

export default function Home() {
  const [role, setRole] = useState<UserRole>("Admin");
  const [activeSection, setActiveSection] = useState("Overview");

  const totals = useMemo(() => {
    const totalLessons = courses.reduce(
      (total, course) =>
        total +
        course.modules.reduce(
          (moduleTotal, module) => moduleTotal + module.lessons.length,
          0,
        ),
      0,
    );
    const activeStudents = learners.length;
    const completionAvg = (
      courses.reduce((total, course) => total + course.completionRate, 0) /
      courses.length
    ).toFixed(1);
    return {
      totalLessons,
      activeStudents,
      completionAvg,
    };
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case "Courses":
        return <CourseManagement role={role} />;
      case "Learners":
        return <LearnerDirectory />;
      case "Player":
        return <CoursePlayer role={role} />;
      case "Analytics":
        return <EngagementInsights />;
      case "Monetization":
        return (
          <section className="space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
                    Revenue hub
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
                    Manage tiers & promos
                  </h3>
                </div>
                <button className="rounded-full border border-emerald-200 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-emerald-600 transition hover:bg-emerald-500/20 dark:border-emerald-500/30 dark:text-emerald-200">
                  Generate report
                </button>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <StatCard
                  title="Stripe MRR"
                  value="$96,430"
                  changeLabel="growth"
                  changeValue="↑ 12% MoM"
                  accent="warning"
                />
                <StatCard
                  title="Avg order value"
                  value="$348"
                  changeLabel="enterprise"
                  changeValue="Bundle unlocks"
                  accent="primary"
                />
                <StatCard
                  title="Scholarships issued"
                  value="24"
                  changeLabel="impact"
                  changeValue="Access grants"
                  accent="success"
                />
              </div>
              <div className="mt-6 grid gap-4 text-sm text-zinc-600 dark:text-zinc-300 md:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-900/70">
                  <p className="font-semibold text-zinc-800 dark:text-white">
                    Subscription tiers
                  </p>
                  <ul className="mt-3 space-y-2">
                    <li>• Creator Launch — $149/mo — 250 seats</li>
                    <li>• Growth Collective — $449/mo — 1,000 seats</li>
                    <li>• Enterprise Elevate — Custom — SSO & SCIM</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-900/70">
                  <p className="font-semibold text-zinc-800 dark:text-white">
                    Payment automations
                  </p>
                  <ul className="mt-3 space-y-2">
                    <li>• Sync invoices to NetSuite nightly</li>
                    <li>• Route cohort renewals to success team</li>
                    <li>• Trigger upsell campaign at 80% completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      case "Automations":
        return (
          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
                Journey builder
              </p>
              <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
                Lifecycle automation
              </h3>
              <div className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                {[
                  "Onboard new learners → assign orientation SCORM → notify mentor",
                  "If progress < 50% by day 10 → send SMS reminder + Slack to coach",
                  "Course completion → issue credential → sync to ATS + CRM",
                ].map((flow) => (
                  <div
                    key={flow}
                    className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4"
                  >
                    {flow}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
                Integrations
              </p>
              <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
                Connect the stack
              </h3>
              <div className="mt-4 grid gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                {[
                  "Salesforce pipeline sync",
                  "Workday roster provisioning",
                  "Slack nudges + AI digests",
                  "HubSpot nurture sequences",
                ].map((integration) => (
                  <div
                    key={integration}
                    className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-zinc-900/70"
                  >
                    {integration}
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      case "Settings":
        return (
          <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
              Platform settings
            </p>
            <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
              Control access & compliance
            </h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">
                <p className="font-semibold text-zinc-800 dark:text-white">
                  Roles & permissions
                </p>
                <ul className="mt-2 space-y-2">
                  <li>• Admin: full access, billing, integrations</li>
                  <li>• Instructor: course authoring, analytics</li>
                  <li>• Student: enrolled content, communities</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300">
                <p className="font-semibold text-zinc-800 dark:text-white">
                  Compliance controls
                </p>
                <ul className="mt-2 space-y-2">
                  <li>• SCORM 1.2 / 2004 conformant</li>
                  <li>• xAPI analytics streaming</li>
                  <li>• SOC2 Type II monitoring</li>
                </ul>
              </div>
            </div>
          </section>
        );
      default:
        return (
          <div className="space-y-6">
            <DashboardOverview />
            <EngagementInsights />
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar active={activeSection} onSelect={setActiveSection} />
      <div className="flex w-full flex-1 flex-col">
        <TopBar role={role} onChangeRole={setRole} />
        <main className="flex-1 space-y-6 bg-transparent px-4 py-6 lg:px-8">
          <section className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-white/10 dark:bg-zinc-950/70">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-500">
                  My Learning Hub
                </p>
                <h1 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">
                  Orchestrate world-class learning programs
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  Author SCORM, video, and live learning experiences. Drive cohort
                  engagement, automate operations, and surface insights across the
                  learner lifecycle.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <StatCard
                  title="Active students"
                  value={`${totals.activeStudents}`}
                  changeLabel="live cohorts"
                  changeValue={`${activities.length} updates today`}
                  accent="primary"
                />
                <StatCard
                  title="Lessons tracked"
                  value={`${totals.totalLessons}`}
                  changeLabel="modules"
                  changeValue="Drag-and-drop builder"
                  accent="neutral"
                />
                <StatCard
                  title="Avg completion"
                  value={`${totals.completionAvg}%`}
                  changeLabel="cohort avg"
                  changeValue="Goal 85%"
                  accent="success"
                />
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {insights.map((item) => (
                <StatCard key={item.title} {...item} />
              ))}
            </div>
          </section>
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
