# Inventario de pantallas V2

URLs canónicas propuestas; mantener redirects desde /jugador, /registro, /tutor y /visor al migrar. Estado inicial: inventario, no afirmación de implementación. Cada vista requiere loading, vacío, error, éxito y permisos cuando aplique.

| Rol | Ruta | Acceso | Datos/acción principal |
|---|---|---|---|
| Público | `/` | Público | Landing editorial |
| Público | `/login` | Público | Inicio de sesión |
| Público | `/register` | Público | Alta según rol |
| Público | `/register/role` | Público | Selección de cuatro cuentas |
| Público | `/forgot-password` | Público | Solicitud de recuperación |
| Público | `/reset-password` | Público | Consumo de token |
| Público | `/verify-email` | Público | Confirmación de correo |
| Público | `/terms` | Público | Términos vigentes |
| Público | `/privacy` | Público | Aviso de privacidad |
| Público | `/safety` | Público | Seguridad y reportes |
| Jugador | `/player/dashboard` | Jugador autenticado + propiedad/relación | Resumen real y tareas |
| Jugador | `/player/profile` | Jugador autenticado + propiedad/relación | Perfil y privacidad |
| Jugador | `/player/profile/edit` | Jugador autenticado + propiedad/relación | Editar perfil propio |
| Jugador | `/player/videos` | Jugador autenticado + propiedad/relación | Videos autorizados |
| Jugador | `/player/videos/new` | Jugador autenticado + propiedad/relación | Crear recurso validado |
| Jugador | `/player/opportunities` | Jugador autenticado + propiedad/relación | Oportunidades y estados |
| Jugador | `/player/messages` | Jugador autenticado + propiedad/relación | Bandeja, conversación y contexto |
| Jugador | `/player/saved` | Jugador autenticado + propiedad/relación | Guardados propios |
| Jugador | `/player/settings` | Jugador autenticado + propiedad/relación | Cuenta, privacidad y cierre |
| Jugador | `/players/[id]` | Según visibilidad; menor nunca público | Detalle bajo permisos |
| Tutor | `/guardian/dashboard` | Tutor autenticado + propiedad/relación | Resumen real y tareas |
| Tutor | `/guardian/player` | Tutor autenticado + propiedad/relación | Selector/perfil del menor |
| Tutor | `/guardian/videos` | Tutor autenticado + propiedad/relación | Videos autorizados |
| Tutor | `/guardian/opportunities` | Tutor autenticado + propiedad/relación | Oportunidades y estados |
| Tutor | `/guardian/messages` | Tutor autenticado + propiedad/relación | Bandeja, conversación y contexto |
| Tutor | `/guardian/authorizations` | Tutor autenticado + propiedad/relación | Consentimientos y revocación |
| Tutor | `/guardian/events` | Tutor autenticado + propiedad/relación | Eventos autorizados |
| Tutor | `/guardian/settings` | Tutor autenticado + propiedad/relación | Cuenta, privacidad y cierre |
| Visor | `/scout/dashboard` | Visor autenticado + propiedad/relación | Resumen real y tareas |
| Visor | `/scout/players` | Visor autenticado + propiedad/relación | Búsqueda y filtros |
| Visor | `/scout/players/[id]` | Visor autenticado + propiedad/relación | Detalle bajo permisos |
| Visor | `/scout/lists` | Visor autenticado + propiedad/relación | Listas propias |
| Visor | `/scout/opportunities` | Visor autenticado + propiedad/relación | Oportunidades y estados |
| Visor | `/scout/messages` | Visor autenticado + propiedad/relación | Bandeja, conversación y contexto |
| Visor | `/scout/clubs` | Visor autenticado + propiedad/relación | Institución vinculada |
| Visor | `/scout/profile` | Visor autenticado + propiedad/relación | Perfil y privacidad |
| Visor | `/scout/settings` | Visor autenticado + propiedad/relación | Cuenta, privacidad y cierre |
| Club | `/club/dashboard` | Club autenticado + propiedad/relación | Resumen real y tareas |
| Club | `/club/profile` | Club autenticado + propiedad/relación | Perfil y privacidad |
| Club | `/club/opportunities` | Club autenticado + propiedad/relación | Oportunidades y estados |
| Club | `/club/opportunities/new` | Club autenticado + propiedad/relación | Crear recurso validado |
| Club | `/club/opportunities/[id]` | Club autenticado + propiedad/relación | Detalle bajo permisos |
| Club | `/club/scouts` | Club autenticado + propiedad/relación | Solicitudes y vínculos |
| Club | `/club/players` | Club autenticado + propiedad/relación | Búsqueda y filtros |
| Club | `/club/messages` | Club autenticado + propiedad/relación | Bandeja, conversación y contexto |
| Club | `/club/statistics` | Club autenticado + propiedad/relación | Métricas reales |
| Club | `/club/settings` | Club autenticado + propiedad/relación | Cuenta, privacidad y cierre |

## Estados especiales

Visor pendiente: explicar solicitud y bloquear búsqueda/contacto. Club pendiente: permitir editar datos y consultar estado; no publicar. Tutor sin menor: invitación a crear perfil supervisado. Verificación revocada: retirar acceso, mostrar motivo comunicable y canal de revisión. Sesión expirada: login con destino validado. Recurso privado ajeno: 404/403 coherente sin filtrar existencia.
