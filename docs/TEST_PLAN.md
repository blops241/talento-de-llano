# Plan de pruebas

## Entornos

Unidad sin credenciales. Integración con PostgreSQL exclusivo de pruebas y migraciones; no ejecutar pruebas destructivas en producción. E2E contra staging con datos ficticios. Cloudinary de desarrollo separado y correo sandbox. Tests no deben depender de nombres/escudos reales.

| Área | Casos positivos | Casos negativos / borde |
|---|---|---|
| Auth | Alta adulta, login, logout, verificación y recuperación | Correo inválido/duplicado, contraseña errónea, token vencido/reutilizado, usuario suspendido, origen ajeno, rate limit |
| Roles | Rutas correctas cuatro roles | Llamada directa a API ajena, rol cliente manipulado, cookie anterior tras revocación |
| Perfil | Crear, editar, leer propietario | ID ajeno, fecha imposible/futura, cambio de edad para eludir tutor, DTO con teléfono/birthDate |
| Tutor | Menor propio, consentimiento específico, revocación | Tutor ajeno, vínculo pendiente/revocado, consentimiento a otro club/evento |
| Visor | Vínculo activo verificado, filtros combinados | Pendiente/rechazado/revocado, club suspendido, perfil oculto, menor sin consentimiento |
| Listas | Crear, agregar, retirar | Lista ajena, duplicado, perfil que dejó de ser visible |
| Video | Carga propia, archivo aceptado, reproducción autorizada | ID ajeno, >100MiB, MIME falso, metadata ausente, publicId ajeno, URL directa no autorizada |
| Oportunidades | Borrador/publicar/cerrar/inscribir | Club ajeno/no verificado, visor publicando, vencida, edad fuera, doble inscripción, carrera por último cupo |
| Mensajes | Participantes válidos, paginación, leídos | No participante, leftAt, bloqueado, institución revocada, tutor faltante, payload excesivo |
| Privacidad | Baja, ARCO, retiro de medios | Datos sobreviven en CDN/backups sin política, indexación accidental, autorización global reutilizada |
| UI | Loading/empty/error/success, teclado y móvil | Datos largos, error de BD mostrado como cero, focus perdido, controles sin label |

## Ejecución requerida

`npm ci`, `npx prisma validate`, `npx prisma generate`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`; integración y E2E por separado con fixtures. Documentar comandos, fecha, salida y limitaciones; no decir que tests unitarios prueban el sistema completo.

QA visual de cada pantalla contra DESIGN_SYSTEM; 390/768/1024/1440 px, contraste, zoom 200%, teclado, error de formulario, vacíos. Un build exitoso no verifica diseño ni funcionamiento de proveedor multimedia.
