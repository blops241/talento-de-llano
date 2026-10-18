# Arquitectura V2

Next.js 16 App Router + React + TypeScript + Tailwind 4 + Prisma 7 + PostgreSQL. Conservar bcryptjs y jose inicialmente para no romper cuentas existentes; endurecer sesión y evaluar biblioteca de autenticación con migración explícita antes de abrir servicio.

`app/` páginas y handlers; `components/` UI reutilizable; `features/` formularios y flujos; `lib/` infraestructura, autorización y validación; `services/` consultas de dominio y transacciones; `prisma/` esquema/migraciones/seed; `tests/` unidades/integración; `docs/` decisiones y operación.

Páginas servidor cargan DTO filtrados; componentes cliente gestionan interacciones locales. Handlers validan origen, sesión, estado actual, permisos, payload y propiedad antes de ejecutar servicio. Servicios no aceptan userId enviado por cliente como identidad autenticada. No cachear datos privados globalmente. Respuestas privadas no-store. No HTML arbitrario en mensajes/biografías.

## Decisiones secundarias

- Conservar Cloudinary ya integrado, sujeto a entrega autenticada y prueba de revocación. La firma de upload debe fijar carpeta, public_id, formatos, tipo de entrega y límites del proveedor. Confirmar tamaño, formato y duración desde API, no desde cliente. No reutilizar URL pública para contenido privado.
- Mensajería con lectura paginada y refresco periódico inicialmente; WebSocket no necesario. Archivos adjuntos quedan fuera del primer MVP hasta tener escaneo y permisos de descarga.
- PostgreSQL como fuente de verdad para límites y sesiones si no hay Redis. Limitar login/cargas/mensajes de forma distribuida; memoria local no basta en varias instancias.
- Correo mediante adaptador de proveedor, tokens con hash y expiración; no devolver reset token en respuesta ni escribirlo en logs productivos.
- Pruebas unitarias con node:test + tsx existentes; integración con BD separada. Navegador E2E requerido antes de declarar MVP terminado.
- Hosting Node compatible con Next.js y conexiones PostgreSQL. Sites ejecuta Workers y su starter usa Vinext; no sustituir stack solicitado para conseguir una URL. Despliegue Next.js pendiente de destino compatible y secretos.

## Seguridad y operación

Headers de seguridad, CSP compatible con assets, Origin/CSRF en mutaciones, cookies HttpOnly/Secure, políticas de autorización próximas a datos, paginación y límites de payload. Observabilidad sin cuerpos de mensajes ni credenciales. Auditoría de verificación, consentimientos y cambios de estado. Backup restaurado en ensayo, monitoreo de fallos y límites de gasto para videos. Secretos sólo en gestor del hosting, nunca en Git.

Fuentes técnicas: [Next auth](https://nextjs.org/docs/app/guides/authentication), documentación instalada `node_modules/next/dist/docs/`, [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [Cloudinary access](https://cloudinary.com/documentation/control_access_to_media), [Prisma migrations](https://www.prisma.io/docs/orm/migrations/applying-a-migration). Consultadas 17/10/2026.
