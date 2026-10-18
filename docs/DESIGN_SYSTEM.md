# Sistema de diseño V2

## Análisis de todas las referencias

| Archivo (17 oct 2026) | Pantalla | Rasgos que conservar | Adaptaciones necesarias |
|---|---|---|---|
| 06_55_25 p.m.png | Landing | Hero negro fotográfico, título de gran peso, lima en LLANO, CTA izquierdo, cards editoriales en crema | Quitar cifras y escudos de terceros; explicar tutor y proceso de verificación |
| 06_55_21 p.m-1.png | Login | Fotografía izquierda, panel crema derecho, título grande, formulario vertical | Labels reales, errores inline, acceso a recuperación operativo |
| 06_55_22 p.m-2.png | Registro | Selección de cuatro roles y formulario, indicador de pasos | Pasos reales, sin fingir correo confirmado; móvil secuencial |
| 06_55_22 p.m-3.png | Visor | Sidebar negra, hero, búsqueda visible, filtros chips, cards de jugadores y listas | Sin puntajes de potencial inventados ni búsqueda antes de aprobación |
| 06_55_23 p.m-4.png | Tutor | Hero horizontal, panel del menor, consentimientos y eventos en cards | Selector de menor, revocación tan accesible como autorización |
| 06_55_24 p.m-5.png | Club | Hero institucional, CTA publicar, filas de oportunidades y agenda lateral | Estado pendiente visible; métricas de BD; sin escudos no autorizados |
| 06_55_25 p.m-6.png | Mensajes | Tres columnas: bandeja, conversación, contexto; mensajes salientes lima claro | Móvil por vistas; reporte/bloqueo; tutor siempre visible cuando corresponda |
| Logotipo Talento de Llano.png | Marca | Símbolo lima y wordmark blanco con textura | Usar PNG original sobre oscuro, no rediseñar; vectorización pendiente |

No se adjuntó pantalla independiente de jugador/perfil/filtros completos. Derivarlas del shell y cards existentes en las referencias, no afirmar copia de una referencia inexistente.

## Tokens propuestos

| Token | Valor | Uso |
|---|---|---|
| ink | #101210 | Texto, navegación |
| charcoal | #202420 | Superficies oscuras elevadas |
| cream | #F5F4EF | Fondo de aplicación y formularios |
| paper | #FFFFFF | Card puntual |
| lime | #B8F34A | CTA con texto oscuro, foco, selección |
| lime-soft | #EAF5D3 | Selección suave, burbuja saliente |
| muted | #60665E | Texto secundario |
| line | #DCDD D5 sin espacio: #DCDDD5 | Bordes |
| danger | #A52828 | Error con icono y texto |
| spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96 px | Ritmo de componentes |
| radius | 4, 8, 12 px | Control, card, panel; evitar pills fuera de chips |
| breakpoints | 640, 768, 1024, 1280 px | Adaptación |

Título: sans de peso 800–900, tracking -0.04em, interlineado 0.98; 64–88 px hero desktop, 40–52 móvil. Cuerpo 16 px, 1.5; labels 14 px, métricas 28–32 px. Usar fuentes locales/licenciadas y fallback sans; no depender de red para compilar. Anotaciones manuscritas son decorativas, breves y no contienen instrucciones esenciales.

Sidebar 232 px desktop; header 64 px; contenido con padding 24–32 px. Grid 12 columnas con separación 24 px, cards 8/4 o 4/4/4 según tarea. Menú móvil con botón rotulado y aria-expanded. Tablas con desbordamiento controlado; filtros en panel plegable. No reducir texto hasta hacerlo ilegible para reproducir la captura.

## Componentes

Brand, Button, Field, ErrorSummary, Badge, EmptyState, AppShell, PageHeading, EditorialHero, PlayerCard, OpportunityRow, ConsentCard, ConversationList, MessageThread, FilterPanel, Pagination. Acciones peligrosas con confirmación y resultado persistente. Interacciones con pending/error/success, sin alert().

Iconos de trazo consistente; no emoji como iconografía principal. Verde de texto en crema requiere tono oscuro, no lima. Focus visible con contraste; targets de al menos 44 px; skip link; mensajes aria-live; alt descriptivo o vacío si decorativo. Fotos no deben contener texto UI incrustado. No usar capturas completas como interfaz ni fotos de referencia como jugadores reales.

## QA visual planificada

Comparar a 1440, 1024, 768 y 390 px; revisar foco, errores, vacío y datos extensos. Evaluar hero, proporción oscuro/claro, ritmo y legibilidad. No se declara QA visual realizado hasta abrir las pantallas implementadas en navegador.
