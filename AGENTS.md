# AGENTS.md — Frontend (multimarca-front)

Guía de arquitectura y convenciones para cualquier agente (Codex, Claude Code, etc.) que trabaje en este repositorio. Léelo antes de tocar código.

Contexto de dominio completo (modelo de datos, reglas de negocio, endpoints del backend): [`docs/spec-sistema-multinegocio.md`](docs/spec-sistema-multinegocio.md). El backend vive en el repo hermano `../multimarca` (ver su propio `AGENTS.md`).

## Qué es esto

Frontend React (Vite) de la plataforma SaaS multi-negocio. Un solo frontend con vistas condicionales según `tipo_negocio_id` — no hay proyectos separados por rubro.

## Estructura de carpetas — regla de oro

```
src/
  pages/
    Negocios/
      NegociosPage.jsx        <- la página en sí (target de la ruta)
      components/             <- componentes SOLO usados por esta página
    Franquicias/
      FranquiciasPage.jsx
      components/
    Usuarios/
      UsuariosPage.jsx
      components/
  components/                 <- SOLO genéricos y reutilizables entre páginas
    Modal.jsx
    Button.jsx
    Input.jsx
    Table.jsx                 <- tabla genérica (columns/rows), sin lógica de dominio
    ErrorBanner.jsx           <- cajita de error, color según status HTTP (ver sección Manejo de errores)
    ProtectedRoute.jsx        <- exige token en localStorage, si no hay redirige a /login
  context/
    NegocioContext.jsx        <- sede activa + trigger de refetch
  lib/
    api.js                    <- instancia axios (baseURL desde VITE_API_URL) + interceptores
    useCrud.js                <- hook genérico de CRUD REST (items/loading/error/create/update/remove)
  App.jsx                     <- rutas (react-router-dom)
```

**Esta es la convención vigente, y difiere del `docs/spec-sistema-multinegocio.md` sección 7**, que describe un directorio `features/` separado a la misma altura de `pages/`. Esa versión quedó descartada en favor de colocar los componentes de cada página dentro de su propia carpeta (`pages/<Page>/components/`). Si vuelves a leer el spec y ves `features/`, ignóralo para efectos de estructura de carpetas — no lo "corrijas" recreando `features/`.

Regla para decidir dónde va un componente nuevo:
- ¿Lo usa una sola página? → `pages/<Page>/components/`.
- ¿Lo podría reusar cualquier página (modal genérico, botón, input)? → `components/` en la raíz de `src/`.

## Routing, autenticación y contexto

- `react-router-dom` wireado en `App.jsx`. **`/` siempre redirige a `/login`** (es la ruta base pedida explícitamente — no la cambies a un dashboard por defecto). Las rutas `/negocios`, `/franquicias`, `/usuarios` están anidadas bajo un layout envuelto en `<ProtectedRoute>` (`src/components/ProtectedRoute.jsx`): si no hay `token` en `localStorage`, redirige a `/login` sin llegar a montar la página.
- El login (`pages/Login/LoginPage.jsx`) guarda `token` y `usuario` en `localStorage` tras `POST /auth/login` y navega a `/negocios`.
- `NegocioContext` (`src/context/NegocioContext.jsx`) guarda `negocioActualId` y expone `seleccionarNegocio(id)`, que además bumpea `refetchToken` — úsalo como dependencia en queries que deban refrescarse cuando el usuario (dueño de franquicia) cambia de sede activa.

## Llamadas HTTP y CRUD

- Usa la instancia de `src/lib/api.js` (axios con `baseURL` = `VITE_API_URL`), no `axios` directo ni `fetch` suelto. Ya trae dos interceptores: uno de request que agrega `Authorization: Bearer <token>` si hay sesión, y uno de response que ante un 401 limpia `localStorage` y manda a `/login` (el token expiró/es inválido — complementa a `ProtectedRoute`, que solo cubre el caso de "no hay token en absoluto").
- Para páginas de administración tipo tabla+formulario (el patrón de Negocios/Franquicias/Usuarios), usa `src/lib/useCrud.js`: `const { items, loading, error, create, update, remove } = useCrud('/recurso')`. No dupliques ese fetch/estado a mano en una página nueva — si el CRUD no encaja con el hook genérico, es más probable que el hook necesite un parámetro nuevo que que la página deba reinventar la lógica.
- Para renderizar la tabla, usa `src/components/Table.jsx` (`columns`/`rows`, con `render` opcional por columna) en vez de un `<table>` a mano.
- Campos "código" (`codigoNegocio`, `codigoFranquicia`) son autogenerados por el backend a partir del nombre — **no van en el formulario de alta/edición**, solo se muestran de solo lectura en la tabla (columna "Código (autogenerado)"). Si agregas un campo similar para un módulo nuevo, no le pongas un `<Input>` — el backend decide ese valor.
- Para cache/refetch de datos del servidor más sofisticado, la librería sugerida por el spec es TanStack Query (React Query) — todavía no está instalada; si la agregas, hazlo al agregar la primera página que realmente lo necesite.

## Manejo de errores de la API

- **Nunca leas `err.response?.data?.error` a mano en un catch.** Usa `parseApiError(err, mensajeDefault)` de `src/lib/api.js` — normaliza cualquier error de axios a `{ status, message }` (`status: null` significa que la request ni llegó a responder, ej. red caída; trátalo igual que un fallo de servidor, nunca como "no encontrado"). `useCrud` ya lo usa internamente para su `error` de carga; en los catch de submit de un formulario (crear/editar) hazlo tú mismo, igual que en `FranquiciasPage`/`NegociosPage`/`UsuariosPage`/`LoginPage`.
- Para mostrar el error, usa `<ErrorBanner error={...} />` (`src/components/ErrorBanner.jsx`) — recibe el objeto `{ status, message }` de `parseApiError` y elige el color solo: `warning` (ámbar) para 400/401/403/404/409 — son casos que el usuario puede corregir (dato inválido, no encontrado, ya existe) — y `error` (rojo) para todo lo demás (5xx, o `status === null`) — algo falló que no es culpa del usuario. No inventes otro componente de error ni repitas `<p className="...-error">` en una página nueva.

## Sistema de diseño

- **Los tokens de color viven únicamente en `src/index.css`** (`:root`, con su variante `@media (prefers-color-scheme: dark)`): `--color-primary`, `--color-accent`, `--color-success`, `--color-error`, `--color-warning` (cada uno con su `-light`/`-soft`/`-hover`), `--color-bg`, `--color-card`, `--color-border`, `--color-text`, `--color-text-secondary`, y `--gradient-brand`. No agregues colores sueltos en un CSS de módulo — si necesitas un color nuevo, es un token nuevo en `index.css`, no un hex hardcodeado en `Negocios.css`.
- `index.css` también mantiene alias estructurales más viejos (`--accent`, `--bg`, `--border`, `--text`, `--text-h`, `--shadow`) que ya consumen `App.css` y los componentes genéricos — están mapeados 1:1 a los tokens de color de arriba, no son un sistema paralelo.
- `--gradient-brand` (`linear-gradient(135deg, primary, accent)`) se usa en dos sitios, a propósito, sin más: el nombre de marca en la nav (`.app-brand`, texto con `background-clip`) y el hover de `.btn-primary`. No lo repartas por toda la UI.
- `App.css` es el CSS de shell: layout de la nav, `.btn`/`.input-field` (usados por `Button.jsx`/`Input.jsx`), `.modal-overlay`/`.modal-content` (usados por `Modal.jsx`), y `.data-table*` (usado por `Table.jsx`). Es decir: **todo lo que sea un componente genérico de `src/components/` tiene su estilo en `App.css`**, nunca en el CSS de un módulo.

## CSS por módulo (para que no se crucen estilos)

Cada página/módulo bajo `pages/` tiene su propio archivo CSS, importado **solo** desde el archivo de esa página, con **todas** sus clases prefijadas con el nombre del módulo en minúsculas:

```
pages/Negocios/Negocios.css       -> clases .negocios-*     (import solo en NegociosPage.jsx)
pages/Franquicias/Franquicias.css -> clases .franquicias-*  (import solo en FranquiciasPage.jsx)
pages/Usuarios/Usuarios.css       -> clases .usuarios-*     (import solo en UsuariosPage.jsx)
```

Reglas:
- Al agregar un módulo/página nueva, créale su propio `<Modulo>.css` en su carpeta y prefija **todas** sus clases con `<modulo>-` (ej. `pagos/Pagos.css` → `.pagos-*`).
- Nunca reutilices el prefijo de otro módulo, y nunca metas una clase de módulo en `App.css` (ni al revés: no metas ahí algo que solo usa una página).
- Los componentes genéricos reutilizables (`components/Table.jsx`, `Modal.jsx`, etc.) no llevan prefijo de módulo — viven en `App.css` porque no pertenecen a ningún módulo específico.
- Los colores siguen viniendo de los tokens de `index.css` (`var(--color-...)`) — el CSS de módulo define layout/spacing/composición propia de esa página, no paleta nueva.

## Variables de entorno y ambientes

- `.env.development` (`VITE_API_URL=http://localhost:4000/api`), `.env.production` (placeholder, backend de prod aún no existe), `.env.example`.
- Vite ya soporta esto de forma nativa vía `--mode`, sin librerías extra:
  - `npm run dev` → modo development (usa `.env.development`).
  - `npm run build` → build en modo production (usa `.env.production`).
  - `npm run preview:prod` → sirve el build de producción localmente.
- Nunca hardcodees una URL de API en un componente — siempre a través de `import.meta.env.VITE_API_URL` (ya encapsulado en `lib/api.js`).

## Cómo agregar una página nueva (checklist)

1. Crea `src/pages/<Nombre>/<Nombre>Page.jsx` + `src/pages/<Nombre>/<Nombre>.css` (clases `.<nombre>-*`) + `src/pages/<Nombre>/components/` si hace falta.
2. Regístrala en `src/App.jsx`, dentro del `<Route>` que envuelve `<ProtectedRoute>` si la página requiere sesión (todas las de administración la requieren).
3. Si es una página de administración con tabla+CRUD, usa `useCrud('/recurso')` + `<Table columns={...} rows={items} />` + `<Modal>` para el formulario — no reinventes el fetch a mano (ver sección "Llamadas HTTP y CRUD").
4. Componentes específicos de esa página van en su carpeta `components/`, nunca en el `components/` raíz. Estilos específicos van en `<Nombre>.css` con prefijo `<nombre>-`, nunca en `App.css`.
