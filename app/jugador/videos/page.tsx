"use client";

import Image from "next/image";
import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

type VideoStatus =
  | "DRAFT"
  | "PROCESSING"
  | "PUBLISHED"
  | "REJECTED";

type VideoType =
  | "MATCH"
  | "TRAINING"
  | "TRYOUT"
  | "HIGHLIGHTS"
  | "OTHER";

type VideoVisibility =
  | "REGISTERED_USERS"
  | "VERIFIED_SCOUTS"
  | "PUBLIC"
  | "PRIVATE";

type VideoFilter = "ALL" | VideoStatus;

type VideoItem = {
  id: string;
  title: string;
  description: string | null;
  type: VideoType;
  competition: string | null;
  occurredAt: string | null;
  fileUrl: string | null;
  thumbnailUrl: string | null;
  durationSeconds: number | null;
  status: VideoStatus;
  visibility: VideoVisibility;
  featured: boolean;
  viewsCount: number;
  savesCount: number;
  createdAt: string;
  updatedAt: string;
};

type VideoForm = {
  title: string;
  description: string;
  type: VideoType;
  competition: string;
  occurredAt: string;
  visibility: VideoVisibility;
};

type VideosApiResponse = {
  ok: boolean;
  message?: string;
  videos?: VideoItem[];
  video?: VideoItem;
};

type UploadSignatureResponse = {
  ok: boolean;
  message?: string;
  upload?: {
    cloudName: string;
    apiKey: string;
    timestamp: number;
    signature: string;
    folder: string;
    publicId: string;
    overwrite: boolean;
    uploadUrl: string;
  };
};

type UploadCompleteResponse = {
  ok: boolean;
  message?: string;
  video?: VideoItem;
};

type CloudinaryUploadResult = {
  public_id: string;
};

const emptyForm: VideoForm = {
  title: "",
  description: "",
  type: "HIGHLIGHTS",
  competition: "",
  occurredAt: "",
  visibility: "REGISTERED_USERS",
};

const MAX_VIDEO_BYTES =
  100 * 1024 * 1024;

const statusLabels: Record<VideoStatus, string> = {
  DRAFT: "Borrador",
  PROCESSING: "Procesando",
  PUBLISHED: "Publicado",
  REJECTED: "Rechazado",
};

const typeLabels: Record<VideoType, string> = {
  MATCH: "Partido",
  TRAINING: "Entrenamiento",
  TRYOUT: "Visoría",
  HIGHLIGHTS: "Highlights",
  OTHER: "Otro",
};

const visibilityLabels: Record<VideoVisibility, string> = {
  REGISTERED_USERS: "Usuarios registrados",
  VERIFIED_SCOUTS: "Solo visores verificados",
  PUBLIC: "Público",
  PRIVATE: "Privado",
};

export default function PlayerVideosPage() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [filter, setFilter] = useState<VideoFilter>("ALL");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);
  const [form, setForm] = useState<VideoForm>(emptyForm);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [busyVideoId, setBusyVideoId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);
  const [uploadProgress, setUploadProgress] =
    useState(0);

  useEffect(() => {
    async function loadVideos() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          "/api/player/videos",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const data =
          (await response.json()) as VideosApiResponse;

        if (!response.ok || !data.ok) {
          setError(
            data.message ??
              "No fue posible cargar tus videos."
          );
          return;
        }

        setVideos(data.videos ?? []);
      } catch (requestError) {
        console.error(
          "Error cargando videos:",
          requestError
        );

        setError(
          "No pudimos conectar con el servidor para cargar tus videos."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadVideos();
  }, []);

  const filteredVideos = useMemo(() => {
    if (filter === "ALL") {
      return videos;
    }

    return videos.filter(
      (video) => video.status === filter
    );
  }, [filter, videos]);

  const featuredVideo = videos.find(
    (video) => video.featured
  );

  const stats = useMemo(() => {
    return {
      published: videos.filter(
        (video) => video.status === "PUBLISHED"
      ).length,
      views: videos.reduce(
        (total, video) => total + video.viewsCount,
        0
      ),
      saves: videos.reduce(
        (total, video) => total + video.savesCount,
        0
      ),
      featured: videos.some(
        (video) => video.featured
      )
        ? 1
        : 0,
    };
  }, [videos]);

  function openCreateModal() {
    setEditingVideo(null);
    setForm(emptyForm);
    setSelectedFile(null);
    setUploadProgress(0);
    setModalError("");
    setModalOpen(true);
  }

  function openEditModal(video: VideoItem) {
    setEditingVideo(video);

    setForm({
      title: video.title,
      description: video.description ?? "",
      type: video.type,
      competition: video.competition ?? "",
      occurredAt: video.occurredAt ?? "",
      visibility: video.visibility,
    });

    setSelectedFile(null);
    setUploadProgress(0);
    setModalError("");
    setModalOpen(true);
  }

  function closeModal() {
    if (isSaving) {
      return;
    }

    setModalOpen(false);
    setEditingVideo(null);
    setForm(emptyForm);
    setSelectedFile(null);
    setUploadProgress(0);
    setModalError("");
  }

  function updateForm<Key extends keyof VideoForm>(
    key: Key,
    value: VideoForm[Key]
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));

    setModalError("");
  }

  function selectVideoFile(
    file: File | null
  ) {
    setModalError("");
    setUploadProgress(0);

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const allowedTypes = [
      "video/mp4",
      "video/quicktime",
      "video/webm",
    ];

    if (!allowedTypes.includes(file.type)) {
      setSelectedFile(null);
      setModalError(
        "Selecciona un archivo MP4, MOV o WebM."
      );
      return;
    }

    if (file.size > MAX_VIDEO_BYTES) {
      setSelectedFile(null);
      setModalError(
        "El video no puede superar 100 MB."
      );
      return;
    }

    setSelectedFile(file);
  }

  async function saveVideo(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSaving) {
      return;
    }

    setModalError("");
    setUploadProgress(0);

    if (form.title.trim().length < 3) {
      setModalError(
        "Escribe un título de al menos 3 caracteres."
      );
      return;
    }

    if (
      selectedFile &&
      editingVideo?.fileUrl
    ) {
      setModalError(
        "Este video ya tiene un archivo asociado. El reemplazo de archivos lo agregaremos después."
      );
      return;
    }

    try {
      setIsSaving(true);

      const response = await fetch(
        editingVideo
          ? `/api/player/videos/${editingVideo.id}`
          : "/api/player/videos",
        {
          method: editingVideo
            ? "PATCH"
            : "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            title: form.title.trim(),
            description:
              form.description.trim() ||
              null,
            type: form.type,
            competition:
              form.competition.trim() ||
              null,
            occurredAt:
              form.occurredAt || null,
            visibility:
              form.visibility,
          }),
        }
      );

      const data =
        (await response.json()) as VideosApiResponse;

      if (
        !response.ok ||
        !data.ok ||
        !data.video
      ) {
        setModalError(
          data.message ??
            "No fue posible guardar el video."
        );
        return;
      }

      let savedVideo = data.video;

      if (
        selectedFile &&
        !savedVideo.fileUrl
      ) {
        const signatureResponse =
          await fetch(
            "/api/player/videos/upload-signature",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                videoId:
                  savedVideo.id,
              }),
            }
          );

        const signatureData =
          (await signatureResponse.json()) as UploadSignatureResponse;

        if (
          !signatureResponse.ok ||
          !signatureData.ok ||
          !signatureData.upload
        ) {
          setModalError(
            signatureData.message ??
              "No fue posible preparar la subida del archivo."
          );
          return;
        }

        const uploadResult =
          await uploadVideoToCloudinary(
            selectedFile,
            signatureData.upload,
            setUploadProgress
          );

        const completeResponse =
          await fetch(
            `/api/player/videos/${savedVideo.id}/upload-complete`,
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                publicId:
                  uploadResult.public_id,
              }),
            }
          );

        const completeData =
          (await completeResponse.json()) as UploadCompleteResponse;

        if (
          !completeResponse.ok ||
          !completeData.ok ||
          !completeData.video
        ) {
          setModalError(
            completeData.message ??
              "El archivo se subió, pero no fue posible completar el registro."
          );
          return;
        }

        savedVideo =
          completeData.video;
      }

      if (editingVideo) {
        setVideos((current) =>
          current.map((video) =>
            video.id === savedVideo.id
              ? savedVideo
              : video
          )
        );
      } else {
        setVideos((current) => [
          savedVideo,
          ...current,
        ]);
      }

      setModalOpen(false);
      setEditingVideo(null);
      setForm(emptyForm);
      setSelectedFile(null);
      setUploadProgress(0);
      setModalError("");
    } catch (requestError) {
      console.error(
        "Error guardando o subiendo video:",
        requestError
      );

      setModalError(
        requestError instanceof Error
          ? requestError.message
          : "No pudimos completar la operación."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function makeFeatured(video: VideoItem) {
    if (video.status !== "PUBLISHED") {
      setError(
        "Solo un video publicado puede marcarse como destacado."
      );
      return;
    }

    try {
      setBusyVideoId(video.id);
      setError("");

      const response = await fetch(
        `/api/player/videos/${video.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "setFeatured",
            featured: true,
          }),
        }
      );

      const data =
        (await response.json()) as VideosApiResponse;

      if (
        !response.ok ||
        !data.ok ||
        !data.video
      ) {
        setError(
          data.message ??
            "No fue posible destacar el video."
        );
        return;
      }

      const featuredId = data.video.id;

      setVideos((current) =>
        current.map((item) =>
          item.id === featuredId
            ? data.video!
            : {
                ...item,
                featured: false,
              }
        )
      );
    } catch (requestError) {
      console.error(
        "Error destacando video:",
        requestError
      );
      setError(
        "No pudimos conectar con el servidor."
      );
    } finally {
      setBusyVideoId(null);
    }
  }

  async function deleteVideo(video: VideoItem) {
    const confirmed = window.confirm(
      `¿Eliminar "${video.title}"? Esta acción no se puede deshacer.`
    );

    if (!confirmed) {
      return;
    }

    try {
      setBusyVideoId(video.id);
      setError("");

      const response = await fetch(
        `/api/player/videos/${video.id}`,
        {
          method: "DELETE",
        }
      );

      const data =
        (await response.json()) as VideosApiResponse;

      if (!response.ok || !data.ok) {
        setError(
          data.message ??
            "No fue posible eliminar el video."
        );
        return;
      }

      setVideos((current) =>
        current.filter(
          (item) => item.id !== video.id
        )
      );
    } catch (requestError) {
      console.error(
        "Error eliminando video:",
        requestError
      );
      setError(
        "No pudimos conectar con el servidor."
      );
    } finally {
      setBusyVideoId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#101411] p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
          Videos
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Cargando tus videos...
        </h1>

        <p className="mt-3 text-sm text-zinc-500">
          Estamos consultando tu biblioteca en
          Talento de Llano.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
            Videos
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Muestra lo que sabes hacer
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Administra los datos de tus jugadas,
            partidos y entrenamientos. La carga
            física del archivo será el siguiente
            paso.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="rounded-xl bg-lime-400 px-6 py-3.5 text-sm font-black text-black transition hover:bg-lime-300"
        >
          + Nuevo video
        </button>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">
          <p className="text-sm font-semibold text-red-300">
            {error}
          </p>
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Videos publicados"
          value={stats.published.toString()}
          description="Contenido visible"
        />

        <StatCard
          label="Visualizaciones"
          value={formatCompactNumber(stats.views)}
          description="Acumuladas"
        />

        <StatCard
          label="Guardados"
          value={formatCompactNumber(stats.saves)}
          description="Acumulados"
        />

        <StatCard
          label="Video destacado"
          value={stats.featured.toString()}
          description="Visible primero en tu perfil"
        />
      </section>

      {featuredVideo && (
        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
            <VideoPreview
              video={featuredVideo}
              large
            />

            <div className="p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-wider text-lime-400">
                {featuredVideo.competition ??
                  typeLabels[featuredVideo.type]}
              </p>

              <h2 className="mt-2 text-2xl font-black text-white">
                {featuredVideo.title}
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                {formatVideoDate(
                  featuredVideo.occurredAt
                )}
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-zinc-400">
                <span>
                  ▶{" "}
                  {featuredVideo.viewsCount.toLocaleString(
                    "es-MX"
                  )}{" "}
                  vistas
                </span>

                <span>
                  ♡ {featuredVideo.savesCount} guardados
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
              Tu presentación
            </p>

            <h2 className="mt-3 text-xl font-black text-white">
              Elige bien tu video destacado
            </h2>

            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Este será uno de los primeros contenidos
              que verá un visor cuando visite tu perfil.
            </p>

            <div className="mt-6 space-y-4">
              <Tip text="Muestra acciones donde realmente participes." />
              <Tip text="Evita clips demasiado largos." />
              <Tip text="Usa videos con buena visibilidad del campo." />
              <Tip text="Agrega contexto del partido o competencia." />
            </div>
          </div>
        </section>
      )}

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
        <div className="border-b border-white/10 px-6 pt-6 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-black text-white">
                Mis videos
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Los registros de esta lista ya vienen
                desde PostgreSQL.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["ALL", "Todos"],
                  ["PUBLISHED", "Publicados"],
                  ["DRAFT", "Borradores"],
                  ["PROCESSING", "Procesando"],
                  ["REJECTED", "Rechazados"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    filter === value
                      ? "bg-lime-400 text-black"
                      : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6" />
        </div>

        <div className="p-6 sm:p-8">
          {filteredVideos.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  busy={
                    busyVideoId === video.id
                  }
                  onMakeFeatured={() =>
                    makeFeatured(video)
                  }
                  onEdit={() =>
                    openEditModal(video)
                  }
                  onDelete={() =>
                    deleteVideo(video)
                  }
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/2">
              <div className="max-w-md text-center">
                <p className="font-black text-white">
                  No hay videos en esta sección
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Crea un borrador con los datos del video.
                  En el siguiente paso conectaremos el
                  archivo real.
                </p>

                {filter === "ALL" && (
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="mt-5 rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
                  >
                    Crear primer video
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <InfoBox
          number="01"
          title="Una jugada por video"
          text="Ayuda al visor a comprender rápidamente qué habilidad quieres mostrar."
        />

        <InfoBox
          number="02"
          title="Agrega contexto"
          text="Indica torneo, partido, categoría y fecha cuando sea relevante."
        />

        <InfoBox
          number="03"
          title="Calidad antes que cantidad"
          text="Selecciona los clips que realmente representen tu nivel."
        />
      </section>

      {modalOpen && (
        <VideoModal
          editing={Boolean(editingVideo)}
          existingFileUrl={
            editingVideo?.fileUrl ?? null
          }
          form={form}
          selectedFile={selectedFile}
          uploadProgress={uploadProgress}
          isSaving={isSaving}
          error={modalError}
          onChange={updateForm}
          onFileChange={selectVideoFile}
          onClose={closeModal}
          onSubmit={saveVideo}
        />
      )}
    </div>
  );
}

function VideoModal({
  editing,
  existingFileUrl,
  form,
  selectedFile,
  uploadProgress,
  isSaving,
  error,
  onChange,
  onFileChange,
  onClose,
  onSubmit,
}: {
  editing: boolean;
  existingFileUrl: string | null;
  form: VideoForm;
  selectedFile: File | null;
  uploadProgress: number;
  isSaving: boolean;
  error: string;
  onChange: <Key extends keyof VideoForm>(
    key: Key,
    value: VideoForm[Key]
  ) => void;
  onFileChange: (
    file: File | null
  ) => void;
  onClose: () => void;
  onSubmit: (
    event: FormEvent<HTMLFormElement>
  ) => void;
}) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <form
        onSubmit={onSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#101411] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
              {editing
                ? "Editar contenido"
                : "Nuevo contenido"}
            </p>

            <h2 className="mt-2 text-2xl font-black text-white">
              {editing
                ? "Editar video"
                : "Crear borrador de video"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Los datos se guardan en PostgreSQL y el
              archivo se sube directamente a Cloudinary
              mediante una firma generada por nuestro
              backend.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:text-white disabled:opacity-50"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
            <p className="text-sm font-semibold text-red-300">
              {error}
            </p>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-dashed border-white/10 bg-[#080b0a] p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime-400/10 text-xl text-lime-400">
            ↑
          </div>

          <p className="mt-4 font-black text-white">
            Archivo de video
          </p>

          {existingFileUrl ? (
            <>
              <p className="mt-2 text-xs leading-5 text-lime-400">
                Este registro ya tiene un archivo de
                video publicado.
              </p>

              <p className="mt-2 text-xs text-zinc-600">
                El reemplazo del archivo se añadirá más
                adelante. Sí puedes editar los metadatos.
              </p>
            </>
          ) : (
            <>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                MP4, MOV o WebM · máximo 100 MB para
                nuestro MVP.
              </p>

              <label className="mt-5 inline-flex cursor-pointer rounded-xl border border-lime-400/20 bg-lime-400/5 px-5 py-3 text-xs font-black text-lime-400 transition hover:bg-lime-400 hover:text-black">
                Seleccionar archivo

                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm"
                  disabled={isSaving}
                  className="hidden"
                  onChange={(event) =>
                    onFileChange(
                      event.target.files?.[0] ??
                        null
                    )
                  }
                />
              </label>

              {selectedFile && (
                <div className="mx-auto mt-4 max-w-md rounded-xl border border-white/10 bg-white/3 px-4 py-3">
                  <p className="truncate text-xs font-bold text-white">
                    {selectedFile.name}
                  </p>

                  <p className="mt-1 text-[11px] text-zinc-600">
                    {formatFileSize(
                      selectedFile.size
                    )}
                  </p>
                </div>
              )}
            </>
          )}

          {isSaving &&
            selectedFile &&
            uploadProgress > 0 && (
              <div className="mx-auto mt-5 max-w-md">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-400">
                    Subiendo video
                  </span>

                  <span className="font-black text-lime-400">
                    {uploadProgress}%
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-lime-400 transition-all"
                    style={{
                      width: `${uploadProgress}%`,
                    }}
                  />
                </div>
              </div>
            )}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <ModalField label="Título">
            <input
              className="input"
              value={form.title}
              maxLength={120}
              placeholder="Ej. Gol y movimientos ofensivos"
              onChange={(event) =>
                onChange(
                  "title",
                  event.target.value
                )
              }
            />
          </ModalField>

          <ModalField label="Tipo de contenido">
            <select
              className="input"
              value={form.type}
              onChange={(event) =>
                onChange(
                  "type",
                  event.target.value as VideoType
                )
              }
            >
              {(
                Object.entries(
                  typeLabels
                ) as Array<
                  [VideoType, string]
                >
              ).map(([value, label]) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </select>
          </ModalField>

          <ModalField label="Competencia o evento">
            <input
              className="input"
              value={form.competition}
              maxLength={120}
              placeholder="Ej. Liga regional"
              onChange={(event) =>
                onChange(
                  "competition",
                  event.target.value
                )
              }
            />
          </ModalField>

          <ModalField label="Fecha">
            <input
              type="date"
              className="input"
              value={form.occurredAt}
              onChange={(event) =>
                onChange(
                  "occurredAt",
                  event.target.value
                )
              }
            />
          </ModalField>
        </div>

        <div className="mt-5">
          <ModalField label="Descripción">
            <textarea
              rows={4}
              maxLength={600}
              value={form.description}
              onChange={(event) =>
                onChange(
                  "description",
                  event.target.value
                )
              }
              className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
              placeholder="Describe brevemente qué debería observar el visor..."
            />
          </ModalField>

          <p className="mt-2 text-right text-xs text-zinc-600">
            {form.description.length}/600
          </p>
        </div>

        <div className="mt-5">
          <ModalField label="Visibilidad">
            <select
              className="input"
              value={form.visibility}
              onChange={(event) =>
                onChange(
                  "visibility",
                  event.target.value as VideoVisibility
                )
              }
            >
              {(
                Object.entries(
                  visibilityLabels
                ) as Array<
                  [VideoVisibility, string]
                >
              ).map(([value, label]) => (
                <option
                  key={value}
                  value={value}
                >
                  {label}
                </option>
              ))}
            </select>
          </ModalField>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving
              ? selectedFile &&
                uploadProgress > 0
                ? `Subiendo... ${uploadProgress}%`
                : "Guardando..."
              : editing
                ? selectedFile
                  ? "Guardar y subir"
                  : "Guardar cambios"
                : selectedFile
                  ? "Guardar y subir"
                  : "Guardar como borrador"}
          </button>
        </div>
      </form>
    </div>
  );
}

function VideoCard({
  video,
  busy,
  onMakeFeatured,
  onEdit,
  onDelete,
}: {
  video: VideoItem;
  busy: boolean;
  onMakeFeatured: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const statusStyle =
    video.status === "PUBLISHED"
      ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
      : video.status === "PROCESSING"
        ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
        : video.status === "REJECTED"
          ? "border-red-400/20 bg-red-400/10 text-red-300"
          : "border-amber-400/20 bg-amber-400/10 text-amber-300";

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e0b]">
      <VideoPreview video={video} />

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-lg border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${statusStyle}`}
          >
            {statusLabels[video.status]}
          </span>

          {video.featured && (
            <span className="rounded-lg bg-lime-400 px-2.5 py-1 text-[10px] font-black uppercase text-black">
              Destacado
            </span>
          )}

          {!video.fileUrl && (
            <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-black uppercase text-zinc-500">
              Archivo pendiente
            </span>
          )}
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-zinc-600">
          {video.competition ??
            typeLabels[video.type]}
        </p>

        <h3 className="mt-2 font-black text-white">
          {video.title}
        </h3>

        <p className="mt-1 text-xs text-zinc-500">
          {formatVideoDate(video.occurredAt)}
        </p>

        <p className="mt-3 text-xs text-zinc-600">
          Visibilidad:{" "}
          {visibilityLabels[video.visibility]}
        </p>

        {video.status === "PUBLISHED" && (
          <div className="mt-4 flex gap-5 text-xs text-zinc-500">
            <span>
              ▶{" "}
              {video.viewsCount.toLocaleString(
                "es-MX"
              )}
            </span>

            <span>♡ {video.savesCount}</span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {!video.featured &&
            video.status === "PUBLISHED" && (
              <button
                type="button"
                disabled={busy}
                onClick={onMakeFeatured}
                className="rounded-xl border border-lime-400/20 px-4 py-2 text-xs font-bold text-lime-400 transition hover:bg-lime-400 hover:text-black disabled:opacity-50"
              >
                {busy
                  ? "Procesando..."
                  : "Destacar"}
              </button>
            )}

          <button
            type="button"
            disabled={busy}
            onClick={onEdit}
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-400 transition hover:text-white disabled:opacity-50"
          >
            Editar
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onDelete}
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-500 transition hover:border-red-500/20 hover:text-red-300 disabled:opacity-50"
          >
            {busy ? "Procesando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </article>
  );
}

function VideoPreview({
  video,
  large = false,
}: {
  video: VideoItem;
  large?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-black ${
        large ? "min-h-80" : "h-52"
      }`}
    >
      {video.fileUrl ? (
        <video
          src={video.fileUrl}
          poster={video.thumbnailUrl ?? undefined}
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-contain"
        >
          Tu navegador no puede reproducir este video.
        </video>
      ) : (
        <>
          <Image
            src={
              video.thumbnailUrl ||
              "/images/hero-futbol.png"
            }
            alt=""
            fill
            className="object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-black/60 font-black text-zinc-500">
              ▶
            </div>

            <span className="mt-3 rounded-lg bg-black/70 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-500">
              Archivo pendiente
            </span>
          </div>
        </>
      )}

      {video.durationSeconds !== null && (
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs text-white">
          {formatDuration(
            video.durationSeconds
          )}
        </span>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-5">
      <p className="text-sm font-bold text-zinc-300">
        {label}
      </p>

      <p className="mt-3 text-3xl font-black text-white">
        {value}
      </p>

      <p className="mt-2 text-xs text-zinc-600">
        {description}
      </p>
    </div>
  );
}

function ModalField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-zinc-300">
        {label}
      </span>

      {children}
    </label>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-[10px] font-black text-lime-400">
        ✓
      </span>

      <p className="text-sm leading-6 text-zinc-400">
        {text}
      </p>
    </div>
  );
}

function InfoBox({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-6">
      <p className="text-xs font-black text-lime-400">
        {number}
      </p>

      <h3 className="mt-4 font-black text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        {text}
      </p>
    </div>
  );
}

function uploadVideoToCloudinary(
  file: File,
  upload: NonNullable<
    UploadSignatureResponse["upload"]
  >,
  onProgress: (value: number) => void
) {
  return new Promise<CloudinaryUploadResult>(
    (resolve, reject) => {
      const request =
        new XMLHttpRequest();

      const formData =
        new FormData();

      formData.append("file", file);
      formData.append(
        "api_key",
        upload.apiKey
      );
      formData.append(
        "timestamp",
        upload.timestamp.toString()
      );
      formData.append(
        "signature",
        upload.signature
      );
      formData.append(
        "folder",
        upload.folder
      );
      formData.append(
        "public_id",
        upload.publicId
      );
      formData.append(
        "overwrite",
        String(upload.overwrite)
      );

      request.open(
        "POST",
        upload.uploadUrl
      );

      request.upload.onprogress = (
        event
      ) => {
        if (!event.lengthComputable) {
          return;
        }

        const progress = Math.round(
          (event.loaded / event.total) *
            100
        );

        onProgress(progress);
      };

      request.onerror = () => {
        reject(
          new Error(
            "La conexión se interrumpió durante la subida."
          )
        );
      };

      request.onload = () => {
        try {
          const response =
            JSON.parse(
              request.responseText
            ) as
              | CloudinaryUploadResult
              | {
                  error?: {
                    message?: string;
                  };
                };

          if (
            request.status < 200 ||
            request.status >= 300 ||
            !("public_id" in response)
          ) {
            const cloudinaryMessage =
              "error" in response
                ? response.error?.message
                : undefined;

            reject(
              new Error(
                cloudinaryMessage ??
                  "Cloudinary rechazó la subida."
              )
            );
            return;
          }

          onProgress(100);
          resolve(response);
        } catch {
          reject(
            new Error(
              "No pudimos interpretar la respuesta de Cloudinary."
            )
          );
        }
      };

      request.send(formData);
    }
  );
}

function formatFileSize(
  bytes: number
) {
  const megabytes =
    bytes / 1024 / 1024;

  return `${megabytes.toFixed(1)} MB`;
}

function formatVideoDate(
  value: string | null
) {
  if (!value) {
    return "Fecha no registrada";
  }

  const date = new Date(
    `${value}T00:00:00.000Z`
  );

  return new Intl.DateTimeFormat(
    "es-MX",
    {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(date);
}

function formatDuration(
  seconds: number
) {
  const minutes = Math.floor(
    seconds / 60
  );

  const remainingSeconds =
    seconds % 60;

  return `${minutes}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
}

function formatCompactNumber(
  value: number
) {
  return new Intl.NumberFormat(
    "es-MX",
    {
      notation: "compact",
      maximumFractionDigits: 1,
    }
  ).format(value);
}
