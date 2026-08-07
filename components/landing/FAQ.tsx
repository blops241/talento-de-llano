const questions = [
  {
    question: "¿Crear un perfil será gratis?",
    answer:
      "Sí. El objetivo es que cualquier jugador pueda crear su perfil deportivo, mostrar su talento y acceder a oportunidades sin tener que pagar por ser considerado.",
  },
  {
    question: "¿Qué pasa si el jugador es menor de edad?",
    answer:
      "El perfil será administrado por su padre, madre o tutor responsable. El adulto tendrá control sobre privacidad, mensajes, solicitudes e interacciones importantes dentro de la plataforma.",
  },
  {
    question: "¿Cómo se verificará a los visores?",
    answer:
      "El proceso contemplará validación de identidad y comprobación de la relación profesional con el club, academia u organización que el visor afirma representar.",
  },
  {
    question: "¿Talento de Llano garantiza entrar a un club?",
    answer:
      "No. La plataforma busca facilitar visibilidad y conexiones legítimas, pero ninguna cuenta, servicio o pago puede garantizar un contrato o lugar dentro de una institución.",
  },
  {
    question: "¿Se podrán reportar perfiles o mensajes sospechosos?",
    answer:
      "Sí. La plataforma contará con herramientas para bloquear usuarios, reportar conductas, denunciar perfiles falsos y enviar casos a revisión.",
  },
  {
    question: "¿Mis datos personales serán públicos?",
    answer:
      "No toda la información será pública. Datos sensibles y de contacto tendrán controles de privacidad, especialmente en perfiles de jugadores menores de edad.",
  },
];

export default function FAQ() {
  return (
    <section
      id="preguntas"
      className="border-t border-white/10 bg-[#080b0a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
            Preguntas frecuentes
          </p>

          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            Lo importante,
            <span className="text-lime-400"> desde el principio.</span>
          </h2>
        </div>

        <div className="mt-14 space-y-4">
          {questions.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-white/10 bg-[#111513] p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-white">
                {item.question}

                <span className="text-xl text-lime-400 transition group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-5 max-w-3xl leading-7 text-zinc-400">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}