# Diseño de datos y transición

Conservar PostgreSQL y Prisma 7. El esquema existente es la base; no reemplazarlo ni editar la migración inicial aplicada. Nombres heredados ClubProfile/Tryout/Application se mantienen como equivalentes a Institution/Opportunity/OpportunityApplication.

## Entidades

| Entidad | Relación y restricciones |
|---|---|
| User | Email normalizado único, hash, rol de producto, estado, emailVerifiedAt; añadir sessionVersion |
| PlayerProfile | userId único nullable; menor sin login; birthDate fecha, posiciones enum, estado/municipio, privacidad |
| PlayerCareer | N:1 jugador; validar años y único periodo actual según regla de negocio |
| GuardianProfile / GuardianPlayer | N:M tutor-jugador; añadir status, verifiedAt, revokedAt y evidencia restringida |
| ScoutProfile / ScoutAffiliation | N:M visor-club; único par; estado y auditoría de aprobador |
| ClubProfile | 1:1 cuenta CLUB; añadir slug único, logo, evidencia privada y revisión |
| Video | N:1 jugador; clave proveedor, estado, visibilidad, tamaño/formato/duración; nunca binario en PostgreSQL |
| Tryout | N:1 club; fechas, cupo, estados; añadir minAge/maxAge y tipo |
| Application | Único evento-jugador; autor tutor si aplica; inscripción transaccional |
| ScoutList / ScoutListPlayer | Nuevos: dueño userId, nombre, único lista-jugador; notas privadas |
| Conversation / Participant / Message | Participante único; leftAt y lastReadAt; contexto de menor; mensajes paginados |
| SavedItem | Migrar a tablas por tipo o CHECK exactamente un destino válido; preservar referencias existentes |
| Consent | Nuevo: jugador, tutor, tipo, scope/evento/institución, versión documento, estado, grantedAt/revokedAt |
| LegalAcceptance | Nuevo: usuario, versión de documento, hash del texto, timestamp; consentimiento separado de aceptación contractual |
| Session / ResetToken / EmailVerificationToken | Tokens aleatorios guardados como hash, expiración, consumo único; sesión revocable |
| Notification / Report | Reutilizar, añadir resolución auditada y bloqueo por par de usuarios |
| AuditEvent / PrivacyRequest | Nuevos: actor/acción/recurso/resultado y solicitudes ARCO; sin secretos ni copias innecesarias de datos |

## Índices y reglas

Scouting: (discoverable, primaryPosition, state), birthDate, available; ordenar por createdAt e id y paginar por cursor. Edad derivada de birthDate, nunca persistir una edad que envejece. Mantener posiciones inglesas existentes con etiquetas españolas. Aplicaciones: único (tryoutId,playerId); evitar sobrecupo con transacción y bloqueo/aislamiento adecuado. Mensajes: (conversationId,createdAt,id). Consentimiento: índice por jugador/tipo/institución/estado; historial inmutable de decisiones.

## Migración segura

1. Obtener copia de esquema y backup restaurable de la BD real; no asumir que coincide con Git.
2. Detectar drift y datos incompatibles: ADMIN, guardados ambiguos, links tutor sin comprobación, archivos públicos con etiqueta privada.
3. Añadir columnas/tablas sin destruir historia; backfill en lotes con trazabilidad.
4. Privacidad inicial cerrada para perfiles nuevos; filas antiguas pasan por revisión, no se publican automáticamente.
5. Añadir constraints tras sanear; migración y rollback operativo documentados; rollback de código no siempre revierte datos.
6. Aplicar primero a PostgreSQL de pruebas; nunca ejecutar migrate reset sobre datos del usuario.

Las tablas propuestas en este documento no se consideran creadas hasta existir migración aplicada y pruebas. Cifrado en tránsito, backups cifrados, cuenta BD de mínimo privilegio, retención por categoría y borrado en proveedor multimedia son parte del diseño operativo.
