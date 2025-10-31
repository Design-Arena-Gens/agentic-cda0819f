import {
  BoltIcon,
  ChatBubbleBottomCenterTextIcon,
  RocketLaunchIcon,
  SignalIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import {
  announcements,
  engagementMetrics,
  liveSessions,
  supportTickets,
} from "@/data/mock-data";
import { courses } from "@/data/mock-data";

export function EngagementInsights() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {engagementMetrics.slice(0, 4).map((metric) => {
          const course = courses.find((c) => c.id === metric.courseId);
          if (!course) return null;
          return (
            <div
              key={metric.courseId}
              className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-emerald-500/10 dark:bg-emerald-500/10"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-500">
                    Engagement
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">
                    {course.title}
                  </p>
                </div>
                <SignalIcon className="size-5 text-emerald-500" />
              </div>
              <dl className="mt-4 space-y-3 text-zinc-600 dark:text-zinc-300">
                <div className="flex items-center justify-between">
                  <dt>Active learners</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-white">
                    {metric.activeLearners}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Avg progress</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-white">
                    {metric.averageProgress}%
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Satisfaction</dt>
                  <dd className="font-semibold text-zinc-900 dark:text-white">
                    {metric.satisfactionScore} / 5
                  </dd>
                </div>
              </dl>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
        <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-500">
                Upcoming live sessions
              </p>
              <h3 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-white">
                High-impact facilitation moments
              </h3>
            </div>
            <RocketLaunchIcon className="size-7 text-sky-500" />
          </div>
          <div className="mt-6 space-y-4">
            {liveSessions.map((session) => {
              const course = courses.find((c) => c.id === session.courseId);
              return (
                <div
                  key={session.id}
                  className="flex items-center justify-between rounded-2xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm text-zinc-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-zinc-200"
                >
                  <div>
                    <p className="font-semibold">{session.title}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {course?.title} •{" "}
                      {new Date(session.scheduledAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}{" "}
                      • {session.duration} min
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-600 dark:text-blue-300">
                      {session.attendees} confirmed
                    </p>
                    <button className="text-xs font-semibold text-blue-500 hover:underline dark:text-blue-300">
                      Launch facilitator hub
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
            <div className="flex items-center gap-3">
              <SparklesIcon className="size-6 text-amber-400" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
                  Announcements
                </p>
                <h4 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  Share updates with cohorts
                </h4>
              </div>
            </div>
            <div className="mt-4 space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
              {announcements.map((announcement) => {
                const course = courses.find(
                  (c) => c.id === announcement.courseId,
                );
                return (
                  <div
                    key={announcement.id}
                    className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4"
                  >
                    <p className="font-semibold text-amber-700 dark:text-amber-200">
                      {announcement.title}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-amber-600/80">
                      {course?.title} • Audience: {announcement.audience}
                    </p>
                    <p className="mt-2 text-sm">{announcement.content}</p>
                    <p className="mt-2 text-xs text-amber-600/80">
                      {new Date(announcement.createdAt).toLocaleString()}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
            <div className="flex items-center gap-3">
              <BoltIcon className="size-6 text-rose-400" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
                  Support desk
                </p>
                <h4 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  Tickets requiring attention
                </h4>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {supportTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-rose-600 dark:border-rose-500/10 dark:bg-rose-500/15 dark:text-rose-200"
                >
                  <p className="font-semibold">{ticket.subject}</p>
                  <p className="text-xs uppercase tracking-wide">
                    Priority: {ticket.priority} • Status: {ticket.status}
                  </p>
                  <p className="mt-2 text-xs">
                    Submitted by {ticket.submittedBy} •{" "}
                    {new Date(ticket.submittedAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 dark:border-white/10 dark:bg-zinc-900/80">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-400">
              Community insights
            </p>
            <h4 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
              Moments that matter for learners
            </h4>
          </div>
          <ChatBubbleBottomCenterTextIcon className="size-6 text-sky-400" />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "Integrated AI coach recommends next best lesson",
            "Automated completion certificates pushed to HRIS",
            "Community challenges drive 32% increase in discussion posts",
          ].map((insight) => (
            <div
              key={insight}
              className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 text-sm text-sky-700 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-200"
            >
              {insight}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
