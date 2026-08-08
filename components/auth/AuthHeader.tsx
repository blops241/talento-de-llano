import Image from "next/image";
import Link from "next/link";

export default function AuthHeader() {
  return (
    <header className="absolute left-0 top-0 z-20 w-full">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0">
            <Image
              src="/images/logo-talento-llano.png"
              alt="Talento de Llano"
              fill
              priority
              sizes="44px"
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

        <Link
          href="/login"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
        >
          Iniciar sesión
        </Link>
      </div>
    </header>
  );
}