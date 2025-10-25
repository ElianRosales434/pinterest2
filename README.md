# pinterest2

Proyecto Angular que usa una API REST construida sobre Firebase Realtime Database.


## Contenido clave
- `src/app/interfaces/post.ts` — interfaz `Post` (title, description, imageUrl, id opcional para que firebase lo agrege).
- `src/app/services/post.service.ts` — servicio que realiza GET/POST a la Realtime Database REST.
- `src/app/pages` — páginas principales: `gallery` (muestra posts) y `create-post` (formulario).
- `src/app/components` — componentes visuales: `card-component`, `search-bar`, `icon-bar`.