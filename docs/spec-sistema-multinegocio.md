# Especificación Técnica: Sistema de Gestión Multi-Negocio

> Documento de contexto para desarrollo. Stack: Backend Node.js (arquitectura hexagonal por módulos) + Frontend React.

---

## 1. Concepto general

Plataforma SaaS que permite gestionar múltiples negocios de distintos rubros (pastelerías, barberías, veterinarias, etc.), donde cada negocio puede:
- Operar de forma independiente o como parte de una franquicia (múltiples sedes bajo una marca).
- Tener un formulario de registro con campos dinámicos según su tipo de rubro.
- Gestionar sus propios usuarios/empleados con aislamiento total respecto a otros negocios.
- Pagar una suscripción a la plataforma (SaaS).
- Vender productos/servicios directo a clientes finales vía e-commerce, con el dinero yendo directo a la cuenta del negocio (no a la plataforma).

---

## 2. Modelo de datos (jerarquía)

```
Franquicia (opcional, agrupa sedes de una misma marca)
   └── Negocio / Sede (obligatorio, unidad operativa mínima — SIEMPRE existe)
          └── Usuario (con rol y scope de acceso)
```

### Reglas de la jerarquía
- Un `negocio` (sede) SIEMPRE existe como entidad, tenga o no franquicia.
- `franquicia_id` en `negocios` es **NULLABLE**. La mayoría de negocios NO tendrán franquicia (son independientes: 1 sede, 1 dueño).
- Solo cuando un mismo dueño/marca tiene 2+ sedes, se crea una `franquicia` y se les asigna el mismo `franquicia_id`.
- Los datos operativos (ventas, citas, productos, pedidos) SIEMPRE cuelgan de `negocio_id` (la sede específica), nunca directamente de `franquicia_id`. La franquicia es solo un nivel de agrupación/reporte.

### Tablas principales

```sql
-- Nivel marca (opcional)
franquicias (id PK, nombre, codigo_franquicia)

-- Tipos de negocio (catálogo de rubros)
tipos_negocio (id PK, nombre)   -- "pastelería", "barbería", "veterinaria"

-- Nivel operativo (siempre existe)
negocios (
  id PK,
  franquicia_id FK NULLABLE,
  tipo_negocio_id FK,
  nombre,
  direccion,
  horario,
  codigo_negocio UNIQUE   -- identificador único, usado en URLs de tienda
)

-- Campos dinámicos por tipo de negocio (evita tabla con columnas NULL para todos los rubros)
campos_categoria (
  id PK,
  tipo_negocio_id FK,
  nombre_campo,
  tipo_dato,        -- texto/numero/booleano/select
  requerido BOOLEAN,
  opciones          -- si tipo_dato = select
)

negocio_valores (
  id PK,
  negocio_id FK,
  campo_id FK,
  valor
)

-- Usuarios y accesos (DOS niveles de pertenencia)
usuarios (id PK, nombre, email, password_hash)

franquicia_usuario (
  franquicia_id FK,
  usuario_id FK,
  rol            -- "dueño de franquicia": ve TODAS las sedes de la marca
)

negocio_usuario (
  negocio_id FK,
  usuario_id FK,
  rol            -- "empleado": ve SOLO su sede
)
```

### Lógica del formulario dinámico
El formulario de registro/edición de un negocio NO tiene columnas fijas por rubro. Flujo:
1. Usuario selecciona `tipo_negocio`.
2. Frontend pide a la API los campos definidos para ese tipo (`GET /api/negocio/campos-formulario`).
3. Frontend renderiza los inputs dinámicamente según lo que devuelve `campos_categoria`.
4. Al guardar, los valores van a `negocio_valores` (clave-valor por negocio).

Esto permite agregar un rubro nuevo (ej: "veterinaria") sin tocar código — solo insertando filas en `campos_categoria`.

---

## 3. Backend: arquitectura hexagonal por módulos (Node.js)

### Principio de capas dentro de cada módulo
- **`domain/`** — entidades y contratos (puertos) puros, sin conocer HTTP ni BD.
- **`application/`** — casos de uso, orquestan domain + repositorios.
- **`infrastructure/`** — adaptadores: controllers HTTP, rutas, implementación real con el ORM (Prisma recomendado), adaptadores a servicios externos (pasarela de pago).

### Estructura de carpetas

```
backend/
├── src/
│   ├── modules/
│   │   ├── usuarios/
│   │   │   ├── domain/{entities, repositories}
│   │   │   ├── application/ (CrearUsuario, ListarUsuarios, AsignarUsuarioANegocio)
│   │   │   └── infrastructure/{http, persistence}
│   │   │
│   │   ├── negocios/
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   └── infrastructure/
│   │   │
│   │   ├── franquicias/
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   └── infrastructure/
│   │   │
│   │   ├── auth/
│   │   │   ├── domain/
│   │   │   ├── application/
│   │   │   └── infrastructure/
│   │   │
│   │   └── pagos/
│   │       ├── domain/
│   │       │   ├── entities/ (Suscripcion, CredencialPasarela)
│   │       │   └── repositories/ (SuscripcionRepository, PasarelaPagoPort)
│   │       ├── application/
│   │       │   ├── suscripciones/
│   │       │   │   ├── CrearSuscripcionNegocio.js   -- negocio paga a la plataforma
│   │       │   │   └── ManejarWebhookSuscripcion.js
│   │       │   └── ecommerce/
│   │       │       ├── GuardarCredencialesPasarela.js
│   │       │       ├── ProcesarPagoCliente.js       -- cliente paga al negocio
│   │       │       └── ManejarWebhookVenta.js
│   │       └── infrastructure/
│   │           ├── gateways/CulqiAdapter.js         -- implementa PasarelaPagoPort
│   │           └── http/{suscripcion.routes, ecommerce.routes}
│   │
│   ├── shared/
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── negocioScope.middleware.js   -- resuelve scope de negocio_id
│   │   ├── security/
│   │   │   └── Cifrador.js                   -- AES-256-GCM para secret_keys
│   │   ├── errors/
│   │   ├── utils/
│   │   └── config/env.js
│   │
│   ├── database/
│   │   ├── prisma/{schema.prisma, migrations/}
│   │   └── client.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/modules/
├── .env
└── package.json
```

---

## 4. Backend: seguridad y endpoints (regla central)

### Regla no negociable
El `negocio_id` **NUNCA** se confía si viene del frontend (body/query/params). Siempre se deriva del token del usuario autenticado, vía middleware.

### Flujo de autenticación y contexto
```
POST /api/login
→ { token, negocio_actual_id, negocios_disponibles: [...] }

POST /api/negocios/seleccionar { negocio_id }
→ valida pertenencia (negocio_usuario o franquicia_usuario) → nuevo token
```

### Resolución de scope (soporta franquicias)
```
Dueño de franquicia   → scope = [sede1_id, sede2_id, sede3_id]
Empleado de una sede  → scope = [sede_especifica_id]

Todas las queries del backend: WHERE negocio_id IN (scope)
```

### Endpoints — siempre genéricos, nunca uno por negocio o por rubro
```
GET  /api/negocio/campos-formulario   → campos según tipo_negocio del token
GET  /api/negocio/recursos            → "servicios"/"productos"/"mascotas" según tipo
GET  /api/citas | /api/productos      → filtrado automático por scope
POST /api/citas | /api/productos      → negocio_id se asigna desde el token, se ignora si viene en el body
```

---

## 5. Multi-tenancy: niveles de aislamiento (para planes de precio)

| Nivel | Descripción | Cuándo |
|---|---|---|
| Compartido (default) | 1 BD, filtrado por `negocio_id` | Mayoría de clientes |
| Schema separado | Mismo motor, schemas por cliente | Aislamiento medio |
| BD dedicada | 1 BD por cliente | Exigencia contractual/legal, cliente grande |

**Importante:** el nivel de aislamiento es un eje INDEPENDIENTE de si el negocio es franquicia o no. Ambos ejes (aislamiento técnico y volumen de sedes) determinan el plan/precio, pero no se derivan uno del otro.

---

## 6. Pagos: dos flujos separados (decisión de arquitectura clave)

Culqi (pasarela elegida) **no ofrece un modelo marketplace con split de pagos** (a diferencia de Stripe Connect) — cada comercio necesita su propia afiliación y credenciales propias. Esto obliga a separar completamente los dos flujos de dinero.

### Flujo A — Negocio paga su suscripción a la plataforma (SaaS)
- Usa **la cuenta Culqi de la plataforma** (una sola, la del dueño del sistema).
- Se basa en el API de Planes + Suscripciones de Culqi (cobro recurrente mensual).
- Tablas:
  ```sql
  planes (id, nombre, precio, tipo_conexion, max_sedes)
  suscripciones (id, negocio_id FK, plan_id FK, estado, fecha_inicio, fecha_fin, culqi_subscription_id)
  pagos (id, suscripcion_id FK, monto, estado, fecha, referencia_pasarela)
  ```
- Webhook de Culqi notifica cobros exitosos/fallidos diariamente → actualizar estado de `suscripciones`.

### Flujo B — Cliente final paga directo al negocio (e-commerce)
- Usa **la cuenta Culqi propia de cada negocio** (sus propias API keys).
- El negocio debe afiliarse a Culqi por su cuenta y pegar sus credenciales en un formulario de configuración dentro de la plataforma.
- Tabla:
  ```sql
  credenciales_pasarela (
    id PK, negocio_id FK,
    public_key,
    secret_key_cifrado,     -- JAMÁS en texto plano
    ultimos_4_visibles,     -- para mostrar en UI sin exponer la key completa
    activo BOOLEAN
  )
  ```
- El backend valida las credenciales contra Culqi antes de guardarlas (llamada de prueba).
- El `secret_key` se cifra con AES-256-GCM (llave maestra en `.env`, nunca en el repo) y solo se desencripta en memoria justo antes de llamar a la API de Culqi.
- El `secret_key` desencriptado NUNCA sale del backend ni se envía al frontend.

### Pendiente de definir (siguiente fase)
- Cómo el cliente final identifica la tienda del negocio: subdominio (`marias-sjl.tuapp.com`) vs ruta (`tuapp.com/tienda/marias-sjl`), usando `codigo_negocio`.
- Modelo de datos de `productos` y `pedidos` del e-commerce (¿genérico o con campos dinámicos por tipo de negocio, igual que `negocio_valores`?).
- Si el e-commerce requiere logística (delivery/recojo en tienda) → posible módulo `pedidos` separado de `pagos`.
- Endpoint completo de checkout (desde captura de tarjeta hasta confirmación por webhook).
- Webhook de venta e-commerce por negocio (diferenciar de qué negocio es cada evento, ya que cada uno tiene su propia cuenta Culqi).

---

## 7. Frontend (React)

### Estrategia general
- Un solo frontend con **componentes/vistas condicionales según `tipo_negocio_id`**, no proyectos separados por rubro (al menos en esta fase).
- Context de "negocio activo" (`NegocioContext`) que guarda la sede seleccionada y dispara refetch al cambiar (relevante para dueños de franquicia con selector de sede).

### Estructura de carpetas — NOTA: implementación real difiere de esta versión

> La versión efectivamente implementada usa carpetas por página bajo `pages/<Page>/components/`
> en lugar de un directorio `features/` separado. Ver `AGENTS.md` del frontend para la convención vigente.

```
frontend/
├── src/
│   ├── pages/                    -- una página por vista principal
│   │   ├── Usuarios.jsx
│   │   ├── Negocios.jsx
│   │   └── Franquicias.jsx
│   ├── features/                 -- componentes específicos por página/dominio
│   │   ├── usuarios/
│   │   │   ├── UsuarioForm.jsx
│   │   │   └── UsuarioTabla.jsx
│   │   ├── negocios/
│   │   ├── franquicias/
│   │   └── pagos/
│   │       ├── CredencialesForm.jsx
│   │       └── EstadoConexion.jsx
│   ├── components/                -- SOLO reutilizables genéricos
│   │   ├── Modal.jsx
│   │   ├── Boton.jsx
│   │   └── Input.jsx
│   └── styles/
```

### Librerías sugeridas
- Cliente HTTP + cache: React Query / TanStack Query (maneja bien el refetch al cambiar de sede activa).
- ORM backend: Prisma (encaja con el modelo relacional de FKs definido).

---

## 8. Reglas de oro (para no perder consistencia en el desarrollo)

1. Un `negocio` (sede) siempre existe; una `franquicia` es opcional y solo agrupa.
2. El `negocio_id` nunca viene del frontend confiado a ciegas — siempre del token, vía middleware de scope.
3. Endpoints genéricos siempre; cero endpoints por cliente o por tipo de negocio.
4. Aislamiento técnico (BD compartida/dedicada) y estructura de franquicia son ejes independientes de precio.
5. El dinero de la suscripción SaaS (negocio → plataforma) y el dinero del e-commerce (cliente final → negocio) usan credenciales de Culqi completamente distintas y separadas — nunca se mezclan.
6. Ningún `secret_key` de pasarela se almacena en texto plano ni se expone al frontend.
7. Empezar simple (1 frontend, 1 BD compartida) y separar solo cuando la complejidad real lo exija.

---

## 9. Estado actual del diseño (checklist)

| Pieza | Estado |
|---|---|
| Modelo de datos (franquicias, negocios, tipos, campos dinámicos) | ✅ Definido |
| Aislamiento multi-tenant (middleware de scope) | ✅ Definido |
| Arquitectura hexagonal por módulos (Node) | ✅ Definida |
| Estructura de carpetas backend y frontend | ✅ Definida |
| Módulo `pagos` con submódulos `suscripciones` y `ecommerce` | ✅ Definido |
| Onboarding de credenciales Culqi por negocio (formulario manual) | ✅ Definido |
| Cifrado de `secret_key` por negocio | ✅ Definido (AES-256-GCM) |
| Modelo de pricing (ejes de aislamiento y volumen) | ✅ Definido a nivel de lógica |
| Endpoint de checkout e-commerce completo | ⏳ Pendiente |
| Webhook de venta e-commerce por negocio | ⏳ Pendiente |
| Modelo de datos de productos/pedidos del e-commerce | ⏳ Pendiente |
| Identificación de tienda por negocio (subdominio vs ruta) | ⏳ Pendiente |
| Logística de pedidos (delivery/recojo) | ⏳ Pendiente |
