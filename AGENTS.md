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
  context/
    NegocioContext.jsx        <- sede activa + trigger de refetch
  lib/
    api.js                    <- instancia axios (baseURL desde VITE_API_URL)
  App.jsx                     <- rutas (react-router-dom)
```

**Esta es la convención vigente, y difiere del `docs/spec-sistema-multinegocio.md` sección 7**, que describe un directorio `features/` separado a la misma altura de `pages/`. Esa versión quedó descartada en favor de colocar los componentes de cada página dentro de su propia carpeta (`pages/<Page>/components/`). Si vuelves a leer el spec y ves `features/`, ignóralo para efectos de estructura de carpetas — no lo "corrijas" recreando `features/`.

Regla para decidir dónde va un componente nuevo:
- ¿Lo usa una sola página? → `pages/<Page>/components/`.
- ¿Lo podría reusar cualquier página (modal genérico, botón, input)? → `components/` en la raíz de `src/`.

## Routing y contexto

- `react-router-dom` ya está wireado en `App.jsx` (rutas `/negocios`, `/franquicias`, `/usuarios`) y `main.jsx` (envuelve todo en `BrowserRouter` + `NegocioProvider`).
- `NegocioContext` (`src/context/NegocioContext.jsx`) guarda `negocioActualId` y expone `seleccionarNegocio(id)`, que además bumpea `refetchToken` — úsalo como dependencia en queries que deban refrescarse cuando el usuario (dueño de franquicia) cambia de sede activa.

## Llamadas HTTP

- Usa la instancia de `src/lib/api.js` (axios con `baseURL` = `VITE_API_URL`), no `axios` directo ni `fetch` suelto, para que todo pase por un único punto de configuración (headers de auth futuros, interceptores, etc.).
- Para cache/refetch de datos del servidor, la librería sugerida por el spec es TanStack Query (React Query) — todavía no está instalada; si la agregas, hazlo al agregar la primera página que realmente consuma datos del backend.

## Variables de entorno y ambientes

- `.env.development` (`VITE_API_URL=http://localhost:4000/api`), `.env.production` (placeholder, backend de prod aún no existe), `.env.example`.
- Vite ya soporta esto de forma nativa vía `--mode`, sin librerías extra:
  - `npm run dev` → modo development (usa `.env.development`).
  - `npm run build` → build en modo production (usa `.env.production`).
  - `npm run preview:prod` → sirve el build de producción localmente.
- Nunca hardcodees una URL de API en un componente — siempre a través de `import.meta.env.VITE_API_URL` (ya encapsulado en `lib/api.js`).

## Cómo agregar una página nueva (checklist)

1. Crea `src/pages/<Nombre>/<Nombre>Page.jsx` + `src/pages/<Nombre>/components/`.
2. Regístrala en `src/App.jsx` (`<Route path="/<ruta>" element={<NombrePage />} />`) y agrega el link en la nav.
3. Si necesita datos del backend, consume `src/lib/api.js` y considera si el fetch debe reaccionar a `refetchToken` de `NegocioContext`.
4. Componentes específicos de esa página van en su carpeta `components/`, nunca en el `components/` raíz.
