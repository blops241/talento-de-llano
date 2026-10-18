# Especificación de producto V2

## Propósito y alcance

Descubrimiento de talento futbolístico en México mediante perfil deportivo, evidencia en video, búsqueda estructurada y oportunidades institucionales. La interfaz no debe premiar viralidad ni inventar potencial numérico. Los siete PNG adjuntos prevalecen sobre el frontend anterior. Referencias visuales no son testimonios, afiliaciones ni datos reales.

Cuatro cuentas públicas: PLAYER, GUARDIAN, SCOUT y CLUB. Menores tienen perfil administrado por tutor; no cuenta independiente en el primer MVP. No existen visores independientes ni un administrador de club separado. Mantener denominaciones técnicas heredadas cuando evite una migración innecesaria.

## Flujos y criterios de aceptación

| Flujo | Resultado verificable |
|---|---|
| Adulto | Registro validado, aceptación versionada, correo verificado, login y perfil persistente; otro jugador no puede editarlo |
| Tutor | Cuenta adulta, creación de menor bajo relación comprobada, perfil privado inicial; no vincular menor ajeno sólo por conocer ID |
| Visor | Registro PENDING, solicitud a institución, aprobación por cuenta de esa institución; búsqueda bloqueada hasta vínculo ACTIVE con club VERIFIED |
| Club | Registro PENDING, revisión humana de identidad institucional, publicación sólo al quedar VERIFIED |
| Video | Reserva de carga propia, validación del objeto en proveedor, archivo protegido, retirada y revocación de acceso verificadas |
| Oportunidad | Borrador, publicación validada, cierre/cancelación, inscripción única, autorización específica para menores |
| Scouting | Filtros combinables, paginación estable, DTO sin contactos privados, listas propias |
| Conversación | Sólo participantes autorizados; tutor incluido y consentimiento vigente para menores; bloquear/revocar acceso |

## Reglas de producto

Perfil privado por defecto. Adulto puede elegir descubrimiento; menor sólo descubrimiento institucional autorizado. Fecha exacta de nacimiento visible únicamente para titular/tutor y operaciones justificadas; en scouting mostrar edad calculada. No mostrar dirección, teléfono ni escuela del menor. Publicación de video no equivale a consentimiento de uso publicitario. Una institución verificada identifica una revisión documental; no garantiza resultados ni conducta futura.

Primera versión sin pagos, intermediación de contratos, comisiones de fichaje, geolocalización precisa, biometría, ranking IA ni mensajes de archivos. Analítica sólo de hechos registrados; cero debe significar cero real y error debe mostrarse como error, nunca como ausencia de datos.

## Definición de terminado

Migraciones aplicadas en PostgreSQL de pruebas y staging; cuatro flujos completos; pruebas de accesos cruzados y revocación; recuperación por correo; política de medios verificada; pruebas visuales desktop/tablet/móvil; datos ficticios identificados; documentos legales completados por responsable; despliegue privado validado. Un modelo en Prisma o un botón visual no constituyen una funcionalidad terminada.
