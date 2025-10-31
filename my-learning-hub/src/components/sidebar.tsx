import { Fragment } from "react";
import {
  AcademicCapIcon,
  AdjustmentsVerticalIcon,
  ChartBarSquareIcon,
  Cog6ToothIcon,
  HomeModernIcon,
  PlayCircleIcon,
  UserGroupIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";

const navigation = [
  {
    label: "Overview",
    icon: HomeModernIcon,
  },
  {
    label: "Courses",
    icon: AcademicCapIcon,
  },
  {
    label: "Learners",
    icon: UserGroupIcon,
  },
  {
    label: "Player",
    icon: PlayCircleIcon,
  },
  {
    label: "Analytics",
    icon: ChartBarSquareIcon,
  },
  {
    label: "Monetization",
    icon: WalletIcon,
  },
  {
    label: "Automations",
    icon: Cog6ToothIcon,
  },
  {
    label: "Settings",
    icon: AdjustmentsVerticalIcon,
  },
];

interface SidebarProps {
  active: string;
  onSelect: (section: string) => void;
}

export function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-zinc-200/60 bg-white/80 backdrop-blur lg:flex lg:flex-col dark:border-white/10 dark:bg-zinc-950/60">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/30">
          <span className="text-lg font-semibold">LMS</span>
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
            My Learning Hub
          </h1>
          <p className="text-xs uppercase tracking-[0.3em] text-sky-600">
            Enterprise LMS
          </p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 pb-6 pt-4">
        {navigation.map((item) => (
          <Fragment key={item.label}>
            <button
              type="button"
              onClick={() => onSelect(item.label)}
              className={clsx(
                "group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                active === item.label
                  ? "bg-sky-500 text-white shadow-sm shadow-sky-500/40"
                  : "text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-white",
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </button>
          </Fragment>
        ))}
      </nav>
      <div className="border-t border-zinc-200/60 px-6 py-4 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
        <p className="font-medium text-zinc-700 dark:text-zinc-200">Storage</p>
        <div className="mt-2 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-full w-3/4 rounded-full bg-sky-500" />
        </div>
        <p className="mt-1">
          75% of 500GB used •{" "}
          <button className="font-semibold text-sky-600 hover:underline">
            Upgrade
          </button>
        </p>
      </div>
    </aside>
  );
}
