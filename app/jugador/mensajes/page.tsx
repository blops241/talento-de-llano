"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";

type Conversation = {
  id: number;
  scoutName: string;
  initials: string;
  role: string;
  club: string;
  verified: boolean;
  subject: string;
  tryout?: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

type Message = {
  id: number;
  sender: "me" | "other";
  text: string;
  time: string;
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    scoutName: "Carlos Mendoza",
    initials: "CM",
    role: "Visor",
    club: "Academia Llaneros",
    verified: true,
    subject: "Seguimiento de visoría",
    tryout: "Captación de talento ofensivo",
    lastMessage: "Nos gustaría conocer un poco más sobre tu trayectoria.",
    time: "10:42",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    scoutName: "Luis Ramírez",
    initials: "LR",
    role: "Visor",
    club: "Club Deportivo Vallarta",
    verified: true,
    subject: "Interés en tu perfil",
    lastMessage: "Revisamos tu video destacado. Buen trabajo.",
    time: "Ayer",
    unread: 0,
    online: false,
  },
  {
    id: 3,
    scoutName: "Fernanda Torres",
    initials: "FT",
    role: "Captación deportiva",
    club: "Academia del Pacífico",
    verified: true,
    subject: "Próxima convocatoria Sub-23",
    tryout: "Próxima convocatoria Sub-23",
    lastMessage: "La convocatoria abrirá próximamente.",
    time: "15 Ago",
    unread: 0,
    online: false,
  },
];

const initialMessages: Record<number, Message[]> = {
  1: [
    {
      id: 1,
      sender: "other",
      text: "Hola Juan. Soy Carlos Mendoza, visor de Academia Llaneros.",
      time: "10:30",
    },
    {
      id: 2,
      sender: "other",
      text: "Vimos tu perfil después de tu postulación a la visoría de captación de talento ofensivo.",
      time: "10:31",
    },
    {
      id: 3,
      sender: "me",
      text: "Hola, mucho gusto. Gracias por revisar mi perfil.",
      time: "10:36",
    },
    {
      id: 4,
      sender: "other",
      text: "Nos gustaría conocer un poco más sobre tu trayectoria y disponibilidad para viajar a Guadalajara.",
      time: "10:42",
    },
  ],
  2: [
    {
      id: 1,
      sender: "other",
      text: "Hola Juan. Revisamos tu video destacado y nos pareció interesante tu movilidad ofensiva.",
      time: "Ayer · 17:14",
    },
    {
      id: 2,
      sender: "me",
      text: "Muchas gracias. Estoy disponible para nuevas oportunidades.",
      time: "Ayer · 17:30",
    },
  ],
  3: [
    {
      id: 1,
      sender: "other",
      text: "Hola Juan. Queríamos avisarte que nuestra convocatoria Sub-23 abrirá próximamente.",
      time: "15 Ago · 12:05",
    },
  ],
};

export default function PlayerMessagesPage() {
  const [conversations, setConversations] =
    useState(initialConversations);

  const [messages, setMessages] =
    useState<Record<number, Message[]>>(initialMessages);

  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [showInfo, setShowInfo] = useState(false);

  const selectedConversation =
    conversations.find(
      (conversation) => conversation.id === selectedId
    ) ?? conversations[0];

  const filteredConversations = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return conversations;

    return conversations.filter((conversation) =>
      [
        conversation.scoutName,
        conversation.club,
        conversation.subject,
        conversation.tryout ?? "",
      ].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [conversations, search]);

  function selectConversation(id: number) {
    setSelectedId(id);
    setShowInfo(false);

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id
          ? {
              ...conversation,
              unread: 0,
            }
          : conversation
      )
    );
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();

    const text = newMessage.trim();

    if (!text) return;

    const message: Message = {
      id: Date.now(),
      sender: "me",
      text,
      time: "Ahora",
    };

    setMessages((current) => ({
      ...current,
      [selectedId]: [
        ...(current[selectedId] ?? []),
        message,
      ],
    }));

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              lastMessage: text,
              time: "Ahora",
            }
          : conversation
      )
    );

    setNewMessage("");
  }

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <section>
        <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
          Mensajes
        </p>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Tus conversaciones
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
          Mantén tus conversaciones deportivas organizadas y
          conoce siempre quién está detrás de cada oportunidad.
        </p>
      </section>

      {/* CHAT */}
      <section className="grid min-h-180 overflow-hidden rounded-3xl border border-white/10 bg-[#101411] xl:grid-cols-[340px_1fr]">
        {/* LISTA */}
        <aside className="border-b border-white/10 xl:border-b-0 xl:border-r">
          <div className="border-b border-white/10 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-black text-white">
                Conversaciones
              </h2>

              <span className="rounded-full bg-lime-400/10 px-2.5 py-1 text-xs font-black text-lime-400">
                {conversations.reduce(
                  (total, conversation) =>
                    total + conversation.unread,
                  0
                )}
              </span>
            </div>

            <div className="relative mt-4">
              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Buscar conversación..."
                className="input pl-10"
              />

              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                ⌕
              </span>
            </div>
          </div>

          <div className="max-h-155 overflow-y-auto">
            {filteredConversations.map(
              (conversation) => {
                const active =
                  conversation.id === selectedId;

                return (
                  <button
                    key={conversation.id}
                    type="button"
                    onClick={() =>
                      selectConversation(
                        conversation.id
                      )
                    }
                    className={`w-full border-b border-white/5 p-5 text-left transition ${
                      active
                        ? "bg-lime-400/7"
                        : "hover:bg-white/3"
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="relative">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
                          {conversation.initials}
                        </div>

                        {conversation.online && (
                          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#101411] bg-lime-400" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-black text-white">
                            {conversation.scoutName}
                          </p>

                          {conversation.verified && (
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime-400 text-[8px] font-black text-black">
                              ✓
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 truncate text-xs font-semibold text-zinc-500">
                          {conversation.club}
                        </p>

                        <p className="mt-2 truncate text-xs text-zinc-500">
                          {conversation.lastMessage}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-[10px] text-zinc-600">
                          {conversation.time}
                        </p>

                        {conversation.unread > 0 && (
                          <span className="mt-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-400 px-1.5 text-[10px] font-black text-black">
                            {conversation.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              }
            )}
          </div>
        </aside>

        {/* CONVERSACIÓN */}
        <div className="flex min-w-0 flex-col">
          {/* CABECERA CHAT */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
                  {selectedConversation.initials}
                </div>

                {selectedConversation.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#101411] bg-lime-400" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-black text-white">
                    {selectedConversation.scoutName}
                  </h2>

                  {selectedConversation.verified && (
                    <span
                      title="Visor verificado"
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[9px] font-black text-black"
                    >
                      ✓
                    </span>
                  )}
                </div>

                <p className="truncate text-xs text-zinc-500">
                  {selectedConversation.role} ·{" "}
                  {selectedConversation.club}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowInfo((current) => !current)
              }
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-black transition ${
                showInfo
                  ? "border-lime-400/30 bg-lime-400/10 text-lime-400"
                  : "border-white/10 bg-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              i
            </button>
          </div>

          {/* CONTEXTO */}
          <div className="border-b border-white/10 bg-[#0c100d] px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-lime-400">
                  Contexto de la conversación
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  {selectedConversation.subject}
                </p>

                {selectedConversation.tryout && (
                  <p className="mt-1 text-xs text-zinc-500">
                    Visoría:{" "}
                    {selectedConversation.tryout}
                  </p>
                )}
              </div>

              {selectedConversation.tryout && (
                <Link
                href="/jugador/visorias"
                className="shrink-0 text-xs font-black text-lime-400 transition hover:text-lime-300"
                >
                Ver visoría →
                </Link>
              )}
            </div>
          </div>

          {/* BODY */}
          <div className="relative flex flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
              {/* MENSAJES */}
              <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-7">
                <div className="flex justify-center">
                  <span className="rounded-full border border-white/10 bg-white/3 px-3 py-1 text-[10px] font-bold text-zinc-600">
                    Hoy
                  </span>
                </div>

                {(messages[selectedId] ?? []).map(
                  (message) => (
                    <MessageBubble
                      key={message.id}
                      message={message}
                    />
                  )
                )}
              </div>

              {/* REDACTAR */}
              <form
                onSubmit={sendMessage}
                className="border-t border-white/10 p-4 sm:p-5"
              >
                <div className="flex items-end gap-3">
                  <button
                    type="button"
                    title="Adjuntar archivo"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-500 transition hover:text-white"
                  >
                    +
                  </button>

                  <div className="min-w-0 flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(event) =>
                        setNewMessage(
                          event.target.value
                        )
                      }
                      rows={1}
                      maxLength={1000}
                      placeholder="Escribe un mensaje..."
                      className="min-h-12 w-full resize-none rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="flex h-12 shrink-0 items-center justify-center rounded-xl bg-lime-400 px-5 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Enviar
                  </button>
                </div>

                <p className="mt-3 text-[10px] text-zinc-600">
                  Evita compartir contraseñas, datos bancarios o
                  información personal sensible.
                </p>
              </form>
            </div>

            {/* PANEL INFORMACIÓN */}
            {showInfo && (
              <aside className="absolute inset-y-0 right-0 z-10 w-full overflow-y-auto border-l border-white/10 bg-[#0c100d] p-6 shadow-2xl sm:w-80 lg:static lg:shadow-none">
                <div className="flex items-center justify-between lg:hidden">
                  <h3 className="font-black text-white">
                    Información
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      setShowInfo(false)
                    }
                    className="text-xl text-zinc-500"
                  >
                    ×
                  </button>
                </div>

                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 font-black text-lime-400">
                    {selectedConversation.initials}
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2">
                    <h3 className="font-black text-white">
                      {selectedConversation.scoutName}
                    </h3>

                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[9px] font-black text-black">
                      ✓
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-zinc-500">
                    {selectedConversation.role}
                  </p>
                </div>

                <div className="my-6 h-px bg-white/10" />

                <InfoRow
                  label="Institución"
                  value={selectedConversation.club}
                />

                <InfoRow
                  label="Verificación"
                  value="Identidad verificada"
                  highlight
                />

                <InfoRow
                  label="Afiliación"
                  value="Institución confirmada"
                  highlight
                />

                <div className="my-6 h-px bg-white/10" />

                <button
                  type="button"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Ver perfil del visor
                </button>

                <button
                  type="button"
                  className="mt-3 w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-zinc-400 transition hover:text-white"
                >
                  Ver institución
                </button>

                <div className="my-6 h-px bg-white/10" />

                <div className="rounded-2xl border border-lime-400/15 bg-lime-400/5 p-4">
                  <p className="text-xs font-black text-lime-400">
                    Contacto verificado
                  </p>

                  <p className="mt-2 text-xs leading-5 text-zinc-500">
                    Este visor aparece afiliado a una
                    institución verificada dentro de Talento de
                    Llano.
                  </p>
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-xl px-4 py-3 text-xs font-bold text-zinc-600 transition hover:bg-red-500/5 hover:text-red-300"
                >
                  Bloquear contacto
                </button>

                <button
                  type="button"
                  className="w-full rounded-xl px-4 py-3 text-xs font-bold text-zinc-600 transition hover:bg-red-500/5 hover:text-red-300"
                >
                  Reportar conversación
                </button>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* SEGURIDAD */}
      <section className="grid gap-5 lg:grid-cols-3">
        <SecurityCard
          title="Verifica con quién hablas"
          text="Revisa siempre el nombre del visor, la institución y sus indicadores de verificación."
        />

        <SecurityCard
          title="Mantén el contexto"
          text="Las conversaciones relacionadas con una visoría muestran la oportunidad que originó el contacto."
        />

        <SecurityCard
          title="Reporta conductas extrañas"
          text="Nunca envíes dinero, contraseñas o documentación sensible por una conversación."
        />
      </section>
    </div>
  );
}

function MessageBubble({
  message,
}: {
  message: Message;
}) {
  const mine = message.sender === "me";

  return (
    <div
      className={`flex ${
        mine ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[70%] ${
          mine
            ? "rounded-br-md bg-lime-400 text-black"
            : "rounded-bl-md border border-white/10 bg-white/5 text-zinc-200"
        }`}
      >
        <p className="text-sm leading-6">
          {message.text}
        </p>

        <p
          className={`mt-1.5 text-right text-[10px] ${
            mine
              ? "text-black/55"
              : "text-zinc-600"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="mb-5">
      <p className="text-[10px] font-black uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p
        className={`mt-1 text-sm font-bold ${
          highlight
            ? "text-lime-400"
            : "text-zinc-300"
        }`}
      >
        {highlight && "✓ "}
        {value}
      </p>
    </div>
  );
}

function SecurityCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-6">
      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/5 text-sm font-black text-lime-400">
        ✓
      </div>

      <h3 className="mt-4 font-black text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        {text}
      </p>
    </div>
  );
}