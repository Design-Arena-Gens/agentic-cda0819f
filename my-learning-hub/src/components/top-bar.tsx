import { Menu, Transition } from "@headlessui/react";
import {
  BellAlertIcon,
  ChevronDownIcon,
  CommandLineIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import clsx from "clsx";
import { Fragment } from "react";
import type { UserRole } from "@/types";

interface TopBarProps {
  role: UserRole;
  onChangeRole: (role: UserRole) => void;
}

const roles: UserRole[] = ["Admin", "Instructor", "Student"];

export function TopBar({ role, onChangeRole }: TopBarProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-200/70 bg-white/80 px-6 backdrop-blur dark:border-white/5 dark:bg-zinc-950/70">
      <div className="flex items-center gap-3">
        <div className="hidden rounded-full border border-sky-100 bg-sky-50/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-sky-600 lg:block">
          {role} MODE
        </div>
        <div className="relative hidden items-center rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-600 shadow-sm focus-within:ring-2 focus-within:ring-sky-500 md:flex dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300">
          <MagnifyingGlassIcon className="mr-2 size-4" />
          <input
            placeholder="Search courses, cohorts, or learners"
            className="w-60 bg-transparent focus:outline-none"
          />
          <span className="ml-2 hidden items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 md:flex">
            <CommandLineIcon className="size-3" />
            K
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Menu as="div" className="relative inline-block text-left">
          <Menu.Button className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-sky-200 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200">
            {role}
            <ChevronDownIcon className="size-4" />
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 z-10 mt-2 w-44 origin-top-right rounded-xl border border-zinc-200 bg-white p-1 text-sm shadow-xl dark:border-white/10 dark:bg-zinc-900">
              {roles.map((item) => (
                <Menu.Item key={item}>
                  {({ active }) => (
                    <button
                      type="button"
                      onClick={() => onChangeRole(item)}
                      className={clsx(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left font-medium",
                        active || item === role
                          ? "bg-sky-500 text-white"
                          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800",
                      )}
                    >
                      {item}
                      {item === "Admin" && (
                        <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                          full access
                        </span>
                      )}
                    </button>
                  )}
                </Menu.Item>
              ))}
            </Menu.Items>
          </Transition>
        </Menu>

        <button
          type="button"
          className="relative flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-500/60 dark:hover:text-sky-400"
        >
          <BellAlertIcon className="size-5" />
          <span className="absolute -top-1 -right-1 inline-flex size-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
            4
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-2 py-1 shadow-sm dark:border-white/10 dark:bg-zinc-900">
          <div className="size-9 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39"
              alt="Profile avatar"
              className="size-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
              Ava Thompson
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Head of Learning
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
