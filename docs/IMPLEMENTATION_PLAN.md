# Plan de implementación con puertas de salida

| Fase | Entregable | Condición de salida |
|---|---|---|
| 0 Auditoría | Inventario, diseño, riesgos, contratos | Documentos definidos antes de implementación |
| 1 Base segura | PostgreSQL staging, migraciones aditivas, sesión revocable, roles, límites | Tests negativos y restore de backup |
| 2 UI pública | Tokens, marca, landing, login, selección/registro cuatro roles | Responsive, accesibilidad y formularios conectados |
| 3 Jugador | Perfil, trayectoria, privacidad, carga de video protegida | Usuario A no modifica B; revocación real de medios |
| 4 Tutor | Relación comprobada, menor privado, consentimientos por alcance | Tutor ajeno rechazado; revocación inmediata |
| 5 Instituciones | Alta pendiente, revisión interna, vínculos y revocación | Ninguna cuenta se autoverifica |
| 6 Scouting | Filtros, DTO, listas y guardados | Sólo perfiles consentidos; paginación y pruebas |
| 7 Oportunidades | CRUD, estados, inscritos, cupo y consentimiento | Carrera de cupos y doble envío resueltos |
| 8 Mensajes | Conversaciones válidas, bandeja, lectura, bloqueo/reportes | No participante rechazado; tutor no removible de conversación de menor |
| 9 Operación | ARCO, baja, moderación, recuperación, métricas reales | Flujos atendibles por responsable, textos legales finalizados |
| 10 Entrega | QA, E2E, build, deploy privado, informe | Todos los flujos de PRODUCT_SPEC verificables |

No se estima fecha de entrega sin disponibilidad de servicios y resolución de datos legales. Commits por área, rama tdl-v2; no merge ni main directo. Refactor gradual de backend existente; las nuevas imágenes son autoridad visual. Ningún seed o mock cuenta como prueba de integración. Cada fase registra implementado/parcial/bloqueado en informe final.
