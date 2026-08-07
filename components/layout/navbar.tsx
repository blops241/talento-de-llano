import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0">
            <Image
              src="/images/logo-talento-llano.png"
              alt="Logo de Talento de Llano"
              fill
              priority
              sizes="48px"
              className="object-contain"
            />
          </div>

          <div className="leading-tight">
            <p className="text-sm font-black tracking-wide text-white">
              TALENTO
            </p>

            <p className="text-sm font-black tracking-wide text-lime-400">
              DE LLANO
            </p>
          </div>
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#inicio"
            className="text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Inicio
          </Link>

          <Link
            href="#como-funciona"
            className="text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Cómo funciona
          </Link>

          <Link
            href="#seguridad"
            className="text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Seguridad
          </Link>

          <Link
            href="#nosotros"
            className="text-sm font-medium text-zinc-300 transition hover:text-white"
          >
            Nosotros
          </Link>
        </nav>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:block"
          >
            Iniciar sesión
          </Link>

          <Link
            href="/registro"
            className="rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-lime-300"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </header>
  );
}