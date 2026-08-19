"use client";

import { AppRole, navigationByRole } from "./navigation";

type TopbarProps = {
  role: AppRole;
  userName: string;
  initials: string;
  onOpenMenu: () => void;
};

export default function Topbar({
  role,
  userName,
  initials,
  onOpenMenu,
}: TopbarProps) {
  const config = navigationByRole[role];

  return (
    <header className="fixed left-0 right-0 top-0 z-30 h-20 border-b border-white/10 bg-[#080b0a]/90 backdrop-blur-xl lg:left-72">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Menú móvil */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Abrir menú"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        {/* BUSCADOR */}
        <div className="hidden w-full max-w-xl sm:block">
          <div className="relative">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>

            <input
              type="search"
              placeholder={config.searchPlaceholder}
              className="h-12 w-full rounded-xl border border-white/10 bg-white/4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/15 focus:border-lime-400/40 focus:bg-white/5"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          {/* Notificaciones */}
          <button
            type="button"
            aria-label="Notificaciones"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-6 w-6"
            >
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-lime-400 ring-2 ring-[#080b0a]" />
          </button>

          <div className="hidden h-8 w-px bg-white/10 sm:block" />

          {/* Usuario */}
          <button
            type="button"
            className="flex items-center gap-3 rounded-xl p-1.5 pr-2 transition hover:bg-white/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-lime-400/60 bg-lime-400/10 text-sm font-black text-white">
              {initials}
            </div>

            <div className="hidden text-left md:block">
              <p className="text-sm font-bold text-white">
                {userName}
              </p>
            </div>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="hidden h-4 w-4 text-zinc-500 md:block"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}