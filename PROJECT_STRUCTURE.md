# Vault - Estructura del Proyecto

## 📁 Directorios Principales

```
src/
├── components/          # Componentes reutilizables
├── context/            # Contextos de React (estado global)
├── hooks/              # Custom hooks
├── lib/                # Utilidades y librerías
├── pages/              # Páginas/Vistas por ruta
├── styles/             # Estilos globales y variables
├── App.jsx             # Componente raíz
├── index.css           # Estilos globales
└── main.jsx            # Punto de entrada
```

## 🧩 Componentes

### Componentes de UI Base
- **Button.jsx/css** - Botón reutilizable con variantes (primary, secondary, danger, success, warning, ghost)
- **Input.jsx/css** - Input/textarea reutilizable con label y validación
- **Modal.jsx/css** - Modal reutilizable con overlay
- **Table.jsx** - Tabla genérica para datos tabulares
- **Loading.jsx/css** - Spinner de carga (nuevo)

### Componentes de Negocio
- **Sidebar.jsx/css** - Navegación lateral con links activos y logout
- **ProtectedRoute.jsx** - Componente para rutas protegidas
- **ModuleCard.jsx/css** - Tarjeta de módulo en landing

## 📄 Páginas

- **Landing/** - Landing page con módulos disponibles
- **Login/** - Página de login
- **Franquicias/** - Gestión de franquicias
- **Negocios/** - Gestión de negocios
- **Usuarios/** - Gestión de usuarios
- **Sesiones/** - Gestión de sesiones
- **GestionModulos/** - Administración de módulos

## 🔧 Contextos (Estado Global)

- **ToastContext.jsx** - Notificaciones tipo toast
- **NegocioContext.jsx** - Estado de negocio seleccionado
- **ConfirmContext.jsx** - Modal de confirmación
- **ThemeContext.jsx** - Tema claro/oscuro (nuevo)

## 🎣 Hooks Personalizados

- **usePermisos.js** - Obtiene módulos y permisos del usuario
- Puedes agregar más hooks aquí según necesites

## 📚 Librerías y Utilidades

- **api.js** - Cliente HTTP (axios)
- **useCrud.js** - Hook para operaciones CRUD
- **toastBridge.js** - Bridge para mostrar toasts
- **validators.js** - Validadores de datos

## 🎨 Estilos

- **variables.css** - Variables CSS (colores, espaciado, sombras, etc.)
- **index.css** - Estilos reset y globales
- Cada componente tiene su propio archivo .css

## 🌈 Paleta de Colores

### Tema Oscuro (Default)
- **Primario**: #0ea5e9 (Teal/Turquesa)
- **Fondo**: #09090b (Negro profundo)
- **Tarjeta**: #121216 (Gris oscuro)
- **Texto primario**: #fafafa (Blanco)
- **Texto secundario**: #d4d4d8 (Gris claro)

### Colores de Estado
- **Success**: #10b981 (Verde)
- **Warning**: #f59e0b (Naranja)
- **Error**: #ef4444 (Rojo)
- **Info**: #06b6d4 (Cyan)

## 🔑 Variables CSS Clave

```css
--spacing-* (xs, sm, md, lg, xl, 2xl, 3xl)
--font-size-* (xs, sm, base, lg, xl, 2xl, 3xl, 4xl)
--radius-* (sm, md, lg, xl)
--transition-fast: 100ms
--transition-normal: 200ms
--shadow-sm, md, lg, xl
```

## 📍 Rutas Principales

- `/login` - Login
- `/` - Landing/Dashboard
- `/franquicias` - Franquicias
- `/negocios` - Negocios
- `/usuarios` - Usuarios
- `/sesiones` - Sesiones
- `/gestion-modulos` - Gestión de módulos

## ⚡ Flujo de Desarrollo

### Crear Nueva Página
1. Crear carpeta en `src/pages/NombrePagina/`
2. Crear `NombrePaginaPage.jsx` y `NombrePagina.css`
3. Agregar ruta en `App.jsx`
4. Actualizar Sidebar si es necesario

### Crear Nuevo Componente
1. Crear `src/components/NombreComponente.jsx`
2. Crear `src/components/NombreComponente.css`
3. Exportar en el componente
4. Importar donde sea necesario

### Usar Loading
```jsx
import Loading from '@/components/Loading'

// Para cargar en contenedor
<Loading label="Cargando datos..." />

// Para cargar pantalla completa
<Loading fullPage label="Cargando..." />
```

### Usar Theme
```jsx
import { useTheme } from '@/context/ThemeContext'

function Component() {
  const { isDark, toggleTheme } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? '☀️ Claro' : '🌙 Oscuro'}
    </button>
  )
}
```

## 🔐 Autenticación

- Token guardado en localStorage
- Rutas protegidas con ProtectedRoute
- usePermisos hook para obtener permisos

## 📡 API

- Base URL configurada en `lib/api.js`
- Interceptores automáticos para token
- Métodos: GET, POST, PUT, DELETE

## 🚀 Stack Tecnológico

- **React** 18+
- **React Router** para navegación
- **Axios** para HTTP
- **CSS** puro (sin framework)
- **Vite** como bundler

## 📝 Convenciones

- **Componentes**: PascalCase (Button, Modal, etc.)
- **Archivos**: PascalCase (Button.jsx, LoginPage.jsx)
- **Carpetas**: PascalCase (components, pages)
- **Variables**: camelCase (isLoading, userData)
- **Clases CSS**: kebab-case (.button-primary, .modal-content)
