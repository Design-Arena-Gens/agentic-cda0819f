import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Fragment } from "react";
import { StatCard } from "./ui/stat-card";
import { activities, courses, revenueSnapshots } from "@/data/mock-data";

const overviewCards = [
  {
    title: "Total courses",
    value: `${courses.length}`,
    changeLabel: "published",
    changeValue: "2 new this month",
    accent: "primary" as const,
  },
  {
    title: "Active learners",
    value: "1,247",
    changeLabel: "engagement",
    changeValue: "+14% vs last month",
    accent: "success" as const,
  },
  {
    title: "Completion rate",
    value: "78%",
    changeLabel: "cohort avg",
    changeValue: "+6 pts vs last cohort",
    accent: "neutral" as const,
  },
  {
    title: "Revenue (MTD)",
    value: "$31,590",
    changeLabel: "net",
    changeValue: "+$4,120 vs last month",
    accent: "warning" as const,
  },
];

export function DashboardOverview() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <div className="rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur xl:col-span-3 dark:border-white/10 dark:bg-zinc-900/80">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-zinc-500">
                Revenue
              </p>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-white">
                Monetization trends
              </h2>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500 transition hover:border-sky-200 hover:text-sky-600 dark:border-white/10 dark:text-zinc-300">
              Export report
              <ArrowUpRightIcon className="size-4" />
            </button>
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSnapshots}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis
                  dataKey="month"
                  stroke="#71717a"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                />
                <YAxis
                  stroke="#71717a"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid rgba(14,165,233,0.2)",
                    boxShadow: "0 10px 30px rgba(14,165,233,0.1)",
                    background: "rgba(15,23,42,0.9)",
                    color: "#f8fafc",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0ea5e9"
                  strokeWidth={2.2}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-sky-500" />
              Revenue
            </div>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              Enrollments
            </div>
            <div className="ml-auto">
              <span className="font-semibold text-zinc-900 dark:text-white">
                Forecast
              </span>{" "}
              +$340k in 12 weeks
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white/90 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur xl:col-span-2 dark:border-white/10 dark:bg-zinc-900/80">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Activity feed
          </h2>
          <p className="text-sm text-zinc-500">
            Real-time updates across automations and cohorts.
          </p>
          <div className="mt-6 space-y-4">
            {activities.map((activity) => (
              <Fragment key={activity.id}>
                <div className="relative rounded-2xl border border-zinc-200/70 bg-white/80 p-4 text-sm shadow-sm dark:border-white/10 dark:bg-zinc-950/60">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-zinc-800 dark:text-white">
                      {activity.message}
                    </p>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                      {new Date(activity.timestamp).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric" },
                      )}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-xs text-zinc-500">
                      {activity.actor}
                      {activity.courseId
                        ? ` • ${
                            courses.find((c) => c.id === activity.courseId)
                              ?.title ?? ""
                          }`
                        : ""}
                    </p>
                    <button className="text-xs font-semibold text-sky-600 hover:underline">
                      View details
                    </button>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
