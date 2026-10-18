# Información externa realmente necesaria

No pegar contraseñas ni tokens en chat o commits. Configurarlos como secretos en el entorno/hosting elegido.

| Requisito | Para qué bloquea | Acción necesaria |
|---|---|---|
| DATABASE_URL PostgreSQL de desarrollo/staging | Migraciones, login y pruebas de persistencia | Instancia accesible desde entorno de ejecución, SSL y usuario limitado; confirmar si hay datos existentes |
| Cloudinary de desarrollo | Subidas y reproducción protegida | CLOUDINARY_CLOUD_NAME, API_KEY, API_SECRET; configurar entrega autenticada y verificar prestaciones de cuenta |
| Correo transaccional | Confirmación y recuperación | Proveedor, remitente/dominio verificado y API key en secreto |
| Destino de hosting Node/Next | Deploy real | Proyecto autorizado, URL base y secretos; no sustituir por hosting estático |
| Identidad de responsable | Aviso integral y contratación | Persona física/moral, domicilio y correo de privacidad/soporte |
| Operación de verificación | Clubes, tutores, moderación | Quién revisa, evidencia mínima, revocación y atención de reportes |
| Dominio y marca | Email, URLs legales y publicación | Confirmar dominio y derechos sobre assets; búsqueda marcaria pendiente |

GitHub ya está accesible; no se necesitan nuevas credenciales GitHub para guardar la rama. AUTH_SECRET se puede generar localmente de forma segura y configurar en hosting; no es una decisión que deba resolver el usuario. Diseño, tokens, nombres secundarios y arquitectura ya están decididos en documentos.
