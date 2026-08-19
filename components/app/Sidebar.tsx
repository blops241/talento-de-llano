"use client";

import Image from "next/image";
import Link from "next/link";
import {
  usePathname,
  useRouter,
} from "next/navigation";
import { useState } from "react";

import {
  AppRole,
  NavIcon,
  NavItem,
  navigationByRole,
} from "./navigation";

type SidebarProps = {
  role: AppRole;
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({
  role,
  open,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navigation = navigationByRole[role];

  const [loggingOut, setLoggingOut] =
    useState(false);

  function isActive(item: NavItem) {
    if (pathname === item.href) {
      return true;
    }

    if (
      item.href !== "/jugador" &&
      item.href !== "/tutor" &&
      item.href !== "/visor" &&
      item.href !== "/club"
    ) {
      return pathname.startsWith(
        `${item.href}/`
      );
    }

    return false;
  }

  async function handleLogout() {
    if (loggingOut) {
      return;
    }

    setLoggingOut(true);

    try {
      const response = await fetch(
        "/api/auth/logout",
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(
          "No se pudo cerrar la sesión."
        );
      }

      onClose();

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error(
        "Error cerrando sesión:",
        error
      );

      alert(
        "No se pudo cerrar la sesión. Inténtalo nuevamente."
      );

      setLoggingOut(false);
    }
  }

  return (
    <>
      {/* FONDO MÓVIL */}
      {open && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col border-r border-white/10 bg-[#070a08] transition-transform duration-300 lg:translate-x-0 ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* =========================
            LOGO
        ========================== */}
        <div className="flex h-24 items-center border-b border-white/10 px-7">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={onClose}
          >
            <div className="relative h-13 w-13 shrink-0">
              <Image
                src="/images/logo-talento-llano.png"
                alt="Talento de Llano"
                fill
                priority
                sizes="52px"
                className="object-contain"
              />
            </div>

            <div className="leading-tight">
              <p className="font-black tracking-wide text-white">
                TALENTO
              </p>

              <p className="font-black tracking-wide text-lime-400">
                DE LLANO
              </p>
            </div>
          </Link>
        </div>

        {/* =========================
            NAVEGACIÓN
        ========================== */}
        <nav className="flex-1 overflow-y-auto px-3 py-6">
          <div className="space-y-1">
            {navigation.main.map((item) => {
              const active =
                isActive(item);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`relative flex h-13 items-center gap-4 rounded-xl px-4 text-sm font-semibold transition ${
                    active
                      ? "bg-lime-400/10 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {active && (
                    <span className="absolute -left-3 top-2 h-9 w-1 rounded-r-full bg-lime-400" />
                  )}

                  <span
                    className={
                      active
                        ? "text-lime-400"
                        : "text-zinc-500"
                    }
                  >
                    <Icon
                      name={item.icon}
                    />
                  </span>

                  {item.label}

                  {item.label ===
                    "Mensajes" && (
                    <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-md bg-lime-400 px-1.5 text-[10px] font-black text-black">
                      3
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="my-6 h-px bg-white/10" />

          <div className="space-y-1">
            {navigation.secondary.map(
              (item) => {
                const active =
                  isActive(item);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex h-13 items-center gap-4 rounded-xl px-4 text-sm font-semibold transition ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="text-zinc-500">
                      <Icon
                        name={item.icon}
                      />
                    </span>

                    {item.label}
                  </Link>
                );
              }
            )}

            {/* =========================
                CERRAR SESIÓN REAL
            ========================== */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex h-13 w-full items-center gap-4 rounded-xl px-4 text-sm font-semibold text-zinc-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogoutIcon />

              {loggingOut
                ? "Cerrando sesión..."
                : "Cerrar sesión"}
            </button>
          </div>
        </nav>

        {/* =========================
            DECORACIÓN
        ========================== */}
        <div className="hidden px-6 pb-6 xl:block">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5">
            <div className="absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-lime-400/10 blur-3xl" />

            <p className="relative text-xs font-black uppercase tracking-widest text-zinc-500">
              Talento de Llano
            </p>

            <p className="relative mt-2 text-sm font-bold leading-6 text-white">
              Sé visto.
              <br />
              Sé reclutado.
            </p>

            <p className="relative mt-1 text-sm font-black text-lime-400">
              Tu talento, tu futuro.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

/* =========================================================
   ICONOS
========================================================= */

function Icon({
  name,
}: {
  name: NavIcon;
}) {
  const common = "h-5 w-5";

  if (name === "home") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
      </svg>
    );
  }

  if (name === "user") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <circle
          cx="12"
          cy="8"
          r="4"
        />

        <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    );
  }

  if (name === "users") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <circle
          cx="9"
          cy="8"
          r="3"
        />

        <circle
          cx="17"
          cy="10"
          r="2"
        />

        <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />

        <path d="M15 15c3 0 5 2 5 5" />
      </svg>
    );
  }

  if (name === "video") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
        />

        <path d="m10 9 5 3-5 3V9Z" />
      </svg>
    );
  }

  if (name === "search") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <circle
          cx="11"
          cy="11"
          r="7"
        />

        <path d="m16 16 5 5" />
      </svg>
    );
  }

  if (name === "binoculars") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <circle
          cx="7"
          cy="16"
          r="4"
        />

        <circle
          cx="17"
          cy="16"
          r="4"
        />

        <path d="m5 13 2-8h3l2 7" />

        <path d="m19 13-2-8h-3l-2 7" />
      </svg>
    );
  }

  if (name === "message") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.5 9.5 0 0 1-4-.9L3 21l1.4-4A8.5 8.5 0 1 1 21 11.5Z" />
      </svg>
    );
  }

  if (name === "bookmark") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4V4Z" />
      </svg>
    );
  }

  if (name === "star") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" />
      </svg>
    );
  }

  if (name === "document") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <path d="M6 2h9l3 3v17H6V2Z" />

        <path d="M14 2v5h5" />

        <path d="M9 12h6M9 16h6" />
      </svg>
    );
  }

  if (name === "settings") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={common}
      >
        <circle
          cx="12"
          cy="12"
          r="3"
        />

        <path d="M19 13.5V10.5l2-1.5-2-3.5-2.5 1A8 8 0 0 0 14 5l-.5-3h-4L9 5a8 8 0 0 0-2.5 1.5l-2.5-1L2 9l2 1.5v3L2 15l2 3.5 2.5-1A8 8 0 0 0 9 19l.5 3h4l.5-3a8 8 0 0 0 2.5-1.5l2.5 1L21 15l-2-1.5Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={common}
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5" />

      <path d="m15 8 4 4-4 4M19 12H9" />
    </svg>
  );
}