import Image from "next/image";
import Link from "next/link";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";

import HowItWorks from "@/components/landing/HowItWorks";
import Security from "@/components/landing/Security";
import Players from "@/components/landing/Players";
import Scouts from "@/components/landing/Scouts";
import About from "@/components/landing/About";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b0a] text-white">
      <Navbar />

      {/* =========================
          HERO
      ========================== */}
      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden pt-20"
      >
        {/* Imagen */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-futbol.png"
            alt="Joven futbolista entrenando en una cancha local"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-linear-to-b from-black/15 via-black/30 to-[#080b0a]" />

        {/* Brillo verde */}
        <div className="absolute left-1/2 top-10 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/10 blur-[140px]" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-lime-400" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-lime-400">
                Talento de Llano
              </span>
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl lg:text-8xl">
              EL TALENTO ESTÁ
              <span className="block text-lime-400">
                EN TODAS PARTES.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-zinc-200 drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)] sm:text-lg">
              Una plataforma creada para que futbolistas con talento puedan
              mostrar lo que saben hacer, encontrar oportunidades reales y ser
              descubiertos por visores verificados.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/registro"
                className="flex h-14 w-full items-center justify-center rounded-xl bg-lime-400 px-8 font-bold text-black transition hover:-translate-y-0.5 hover:bg-lime-300 sm:w-auto"
              >
                Crear mi perfil
              </Link>

              <Link
                href="#como-funciona"
                className="flex h-14 w-full items-center justify-center rounded-xl border border-white/15 bg-black/30 px-8 font-semibold text-white backdrop-blur-md transition hover:bg-white/10 sm:w-auto"
              >
                Conocer la plataforma
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-300">
              <span>✓ Visores verificados</span>
              <span>✓ Protección para menores</span>
              <span>✓ Oportunidades reales</span>
            </div>
          </div>

          {/* Características */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md md:grid-cols-4">
            <div className="bg-black/45 p-6 text-center">
              <p className="text-2xl font-black text-white">100%</p>
              <p className="mt-1 text-xs text-zinc-400">
                Enfocado en fútbol
              </p>
            </div>

            <div className="bg-black/45 p-6 text-center">
              <p className="text-2xl font-black text-lime-400">✓</p>
              <p className="mt-1 text-xs text-zinc-400">
                Visores verificados
              </p>
            </div>

            <div className="bg-black/45 p-6 text-center">
              <p className="text-2xl font-black text-white">18+</p>
              <p className="mt-1 text-xs text-zinc-400">
                Control para adultos
              </p>
            </div>

            <div className="bg-black/45 p-6 text-center">
              <p className="text-2xl font-black text-lime-400">🛡</p>
              <p className="mt-1 text-xs text-zinc-400">
                Protección de menores
              </p>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />

      <Security />

      <Players />

      <Scouts />

      <About />

      <FAQ />

      <FinalCTA />

      <Footer />
    </main>
  );
}