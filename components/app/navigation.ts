export type AppRole = "player" | "guardian" | "scout" | "club";

export type NavIcon =
  | "home"
  | "user"
  | "users"
  | "video"
  | "search"
  | "binoculars"
  | "message"
  | "bookmark"
  | "star"
  | "list"
  | "document"
  | "settings";

export type NavItem = {
  label: string;
  href: string;
  icon: NavIcon;
};

export type NavigationConfig = {
  main: NavItem[];
  secondary: NavItem[];
  searchPlaceholder: string;
};

export const navigationByRole: Record<AppRole, NavigationConfig> = {
  player: {
    main: [
      {
        label: "Inicio",
        href: "/jugador",
        icon: "home",
      },
      {
        label: "Mi perfil",
        href: "/jugador/perfil",
        icon: "user",
      },
      {
        label: "Videos",
        href: "/jugador/videos",
        icon: "video",
      },
      {
        label: "Visorías",
        href: "/jugador/visorias",
        icon: "binoculars",
      },
      {
        label: "Mensajes",
        href: "/jugador/mensajes",
        icon: "message",
      },
      {
        label: "Guardados",
        href: "/jugador/guardados",
        icon: "bookmark",
      },
    ],

    secondary: [
      {
        label: "Configuración",
        href: "/jugador/configuracion",
        icon: "settings",
      },
    ],

    searchPlaceholder:
      "Buscar oportunidades, clubes, visorías...",
  },

  guardian: {
    main: [
      {
        label: "Inicio",
        href: "/tutor",
        icon: "home",
      },
      {
        label: "Mi perfil",
        href: "/tutor/perfil",
        icon: "user",
      },
      {
        label: "Mis jugadores",
        href: "/tutor/jugadores",
        icon: "users",
      },
      {
        label: "Videos",
        href: "/tutor/videos",
        icon: "video",
      },
      {
        label: "Visorías",
        href: "/tutor/visorias",
        icon: "binoculars",
      },
      {
        label: "Mensajes",
        href: "/tutor/mensajes",
        icon: "message",
      },
      {
        label: "Guardados",
        href: "/tutor/guardados",
        icon: "bookmark",
      },
    ],

    secondary: [
      {
        label: "Configuración",
        href: "/tutor/configuracion",
        icon: "settings",
      },
    ],

    searchPlaceholder:
      "Buscar oportunidades, clubes, visorías...",
  },

  scout: {
    main: [
      {
        label: "Inicio",
        href: "/visor",
        icon: "home",
      },
      {
        label: "Mi perfil",
        href: "/visor/perfil",
        icon: "user",
      },
      {
        label: "Buscar talento",
        href: "/visor/talento",
        icon: "search",
      },
      {
        label: "Videos",
        href: "/visor/videos",
        icon: "video",
      },
      {
        label: "Shortlists",
        href: "/visor/shortlists",
        icon: "star",
      },
      {
        label: "Visorías",
        href: "/visor/visorias",
        icon: "binoculars",
      },
      {
        label: "Mensajes",
        href: "/visor/mensajes",
        icon: "message",
      },
      {
        label: "Guardados",
        href: "/visor/guardados",
        icon: "bookmark",
      },
    ],

    secondary: [
      {
        label: "Configuración",
        href: "/visor/configuracion",
        icon: "settings",
      },
    ],

    searchPlaceholder:
      "Buscar talento por nombre, posición, estado...",
  },

  club: {
    main: [
      {
        label: "Inicio",
        href: "/club",
        icon: "home",
      },
      {
        label: "Perfil del club",
        href: "/club/perfil",
        icon: "user",
      },
      {
        label: "Visores",
        href: "/club/visores",
        icon: "users",
      },
      {
        label: "Visorías",
        href: "/club/visorias",
        icon: "binoculars",
      },
      {
        label: "Aplicaciones",
        href: "/club/aplicaciones",
        icon: "document",
      },
      {
        label: "Talento guardado",
        href: "/club/guardados",
        icon: "bookmark",
      },
      {
        label: "Mensajes",
        href: "/club/mensajes",
        icon: "message",
      },
    ],

    secondary: [
      {
        label: "Configuración",
        href: "/club/configuracion",
        icon: "settings",
      },
    ],

    searchPlaceholder:
      "Buscar talento, aplicaciones, visorías...",
  },
};