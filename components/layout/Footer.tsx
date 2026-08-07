import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <p className="text-lg font-black text-white">
              TALENTO
              <span className="block text-lime-400">DE LLANO</span>
            </p>

            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">
              El talento no siempre está donde están los reflectores.
            </p>
          </div>

          {/* Plataforma */}
          <div>
            <p className="text-sm font-bold text-white">Plataforma</p>

            <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-500">
              <Link href="#como-funciona" className="hover:text-white">
                Cómo funciona
              </Link>

              <Link href="#jugadores" className="hover:text-white">
                Para jugadores
              </Link>

              <Link href="#visores" className="hover:text-white">
                Para visores
              </Link>

              <Link href="#seguridad" className="hover:text-white">
                Seguridad
              </Link>
            </div>
          </div>

          {/* Empresa */}
          <div>
            <p className="text-sm font-bold text-white">Talento de Llano</p>

            <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-500">
              <Link href="#nosotros" className="hover:text-white">
                Nosotros
              </Link>

              <Link href="#preguntas" className="hover:text-white">
                Preguntas frecuentes
              </Link>

              <span>Contacto</span>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-bold text-white">Legal</p>

            <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-500">
              <span>Privacidad</span>
              <span>Términos y condiciones</span>
              <span>Protección de menores</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Talento de Llano. Todos los derechos reservados.
          </p>

          <p>
            Hecho para que el talento tenga oportunidad de ser visto.
          </p>
        </div>
      </div>
    </footer>
  );
}