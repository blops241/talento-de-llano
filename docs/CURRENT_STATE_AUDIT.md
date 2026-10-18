# Auditoría de Talento de Llano

Fecha: 17 de octubre de 2026. Base remota: `blops241/talento-de-llano`, commit `9a133fd243e6d2c54f367f9584ebcad70ed01fec`. Rama de trabajo: `tdl-v2`. No se modifica main.

## Evidencia y límites

Se inspeccionó el árbol completo del repositorio y se descargaron 67 archivos de texto de aplicación, configuración y migración, excluyendo copias de skills y código generado. Se revisaron las siete referencias de pantallas y el PNG del logo. La clonación por HTTPS no tuvo credenciales de Git; la lectura y los commits remotos se realizan con la conexión GitHub autorizada. La copia local es un snapshot, no una clonación con historial; nunca se hará force-push de su historial.

## Lo que existe

| Área | Evidencia | Decisión |
|---|---|---|
| Stack | Next ^16.3.3, React 19.2.8, Prisma ^7.9.1, Tailwind 4, Zod 4 | Mantener versiones del lockfile; no sustituir por SQLite/Vinext |
| Auth | login, logout, me; bcrypt coste 12 en registro, JWT HS256 y cookie HttpOnly | Reutilizar y endurecer; existencia de código no prueba de funcionamiento en producción |
| Jugador | API de registro adulto, perfil, trayectoria y videos con consultas Prisma | Conservar contratos mientras se migra UI |
| Video | Firma Cloudinary, confirmación consultando API del proveedor y límite 100 MiB | Conservar validación de propiedad; revisar entrega privada y formatos |
| Datos | 17 modelos, migración SQL inicial, PostgreSQL | Migraciones aditivas; no resetear BD existente |
| UI | Landing, login, registro, ocho vistas de jugador, shell compartido | Sustituir gradualmente según referencias V2 |
| Tutor y visor | Formularios extensos, sin endpoints de registro correspondientes en árbol | No considerarlos registros reales |
| Club | Modelo existente, sin dashboard ni API de gestión en árbol | Implementación pendiente |
| Mensajes/guardados/oportunidades | Modelos presentes; vistas de jugador con contenido fijo | Reemplazar por consultas y estados vacíos |
| QA | Sin suite de tests ni scripts typecheck/test | Crear y ejecutar, con integración en PostgreSQL separado |

## Riesgos concretos

1. La sesión contiene rol durante siete días; cada operación necesita consultar estado/rol actual y revocación. Cerrar sesión elimina cookie, pero no invalida por sí solo copias de un JWT.
2. VideoVisibility es un enum; la subida usa entrega predeterminada de Cloudinary. Una URL pública no se vuelve privada al cambiar ese enum. No habilitar videos de menores hasta probar almacenamiento y entrega protegidos.
3. Registro de jugador no exige aceptación de versión de términos ni registra su evidencia. Verificación de correo y recuperación no aparecen implementadas.
4. No se observa limitación de intentos de login ni control explícito de origen en handlers mutables inspeccionados.
5. PlayerProfile nace discoverable=true, showMunicipality=true y verifiedScoutsOnly=false. Cambiar valores por defecto y revisar filas existentes antes de abrir scouting.
6. SavedItem permite varias referencias nulas sin CHECK que obligue exactamente una; normalizar o añadir restricción después de sanear datos.
7. Enum ADMIN heredado no equivale a administrador del club. No ofrecerlo en registro. Eliminarlo requiere revisar cuentas existentes; no cambiar enum destructivamente a ciegas.
8. Tryout admite createdByScoutId. La V2 permitirá crear/publicar oportunidades sólo a la cuenta CLUB propietaria, no al visor.
9. Tarjetas/contadores fijos del dashboard pueden confundirse con actividad real. Retirarlos del flujo productivo.

## Dependencias externas

No se proporcionó DATABASE_URL, credenciales de Cloudinary, proveedor de correo ni destino de hosting de Next.js. Instalar dependencias y comprobar compilación no sustituye probar esos servicios. Ver EXTERNAL_REQUIREMENTS.md.
