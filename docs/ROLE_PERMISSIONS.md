# Roles y autorización

Todas las decisiones se verifican en servidor junto a la consulta, no sólo en menú/layout. Sesión válida + cuenta activa + recurso accesible + relación vigente. Denegar por defecto.

| Acción | Jugador | Tutor | Visor | Club |
|---|---|---|---|---|
| Editar perfil jugador | Propio adulto | Menor vinculado y vínculo aprobado | No | No |
| Leer perfil privado | Propio | Vinculado | Sólo alcance autorizado; nunca por rol solamente | Sólo alcance autorizado |
| Descubrir perfiles | No catálogo institucional | No catálogo institucional | Vínculo ACTIVE + club VERIFIED | Club propio VERIFIED |
| Cargar/retirar video | Propio | Menor vinculado con autorización | No | No |
| Publicar oportunidad | No | No | No | Propia y VERIFIED |
| Inscribirse | Propio, elegible | Vinculado + consentimiento por evento | No | No |
| Revisar candidatos | No | No | No en MVP | Oportunidad propia |
| Aprobar vínculo visor | No | No | Solicitar/revocar el propio | Sólo club propio |
| Crear lista | No | No | Propia, elegible | Seguimiento institucional propio |
| Consentir por menor | No | Vinculado y legitimación comprobada | No | No |
| Leer/enviar mensajes | Participante habilitado | Participante, menor correspondiente | Participante + elegibilidad vigente | Participante + club VERIFIED |
| Guardar oportunidad | Propia | Propia para menor | Consulta | Consulta |
| Verificar institución | No | No | No | No autoaprobación |

Verificación institucional: operación interna de plataforma, fuera de las cuatro cuentas de producto; requerirá proceso restringido y auditado. No utilizar un rol ADMIN heredado para dar al visor privilegios de club.

Vínculo tutor: pendiente → comprobado → revocado. No permitir apropiarse de un perfil con su ID/email. Vínculo visor: PENDING → ACTIVE o REJECTED; ACTIVE → REVOKED. Conservar ACTIVE existente y rotular Aprobado en UI. Institución: PENDING → VERIFIED o REJECTED; revocación debe quitar privilegios inmediatamente.

Menores: para lectura institucional exigir vínculo tutor vigente y consentimiento de descubrimiento; para video consentimiento específico de medios; para contacto consentimiento específico a institución y tutor participante; para evento consentimiento al evento. Bloqueo explícito vence permisos generales. Verificar nuevamente al enviar y al leer, no sólo al crear conversación. Listas no deben eludir una revocación de visibilidad.

No devolver objetos Prisma completos al cliente: DTO con campos mínimos. Los IDs no son secretos ni prueba de propiedad. Probar tutor A contra menor B, club A contra oportunidad B, visor revocado con cookie anterior y usuario no participante contra conversación.
