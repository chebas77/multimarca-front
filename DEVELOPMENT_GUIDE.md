# Guía de Desarrollo - Vault

## 🚀 Empezando

### Estructura Principal
Consulta `PROJECT_STRUCTURE.md` para ver la estructura completa del proyecto.

### Instalar Dependencias
```bash
npm install
```

### Ejecutar Desarrollo
```bash
npm run dev
```

### Build para Producción
```bash
npm run build
```

---

## 📦 Componentes Principales

### Loading Component
Componente para mostrar estado de carga.

**Uso en contenedor:**
```jsx
import Loading from '@/components/Loading'

export default function MyPage() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div>
      {isLoading ? (
        <Loading label="Cargando datos..." />
      ) : (
        <div>Contenido aquí</div>
      )}
    </div>
  )
}
```

**Uso fullpage:**
```jsx
{isLoading && <Loading fullPage label="Cargando aplicación..." />}
```

**Props:**
- `fullPage` (boolean) - Si es true, cubre la pantalla completa. Default: false
- `label` (string) - Texto a mostrar bajo el spinner. Default: "Cargando..."

---

## 🌓 Sistema de Tema (Dark/Light Mode)

### Cómo Funciona
- El tema se gestiona a través de `ThemeContext`
- Se guarda en localStorage automáticamente
- Usa clases CSS (`dark-theme` / `light-theme`) en el HTML
- Puedes usar `useTheme()` en cualquier componente

### Acceder al Estado del Tema
```jsx
import { useTheme } from '@/context/ThemeContext'

export default function MyComponent() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div>
      <p>Tema actual: {isDark ? 'Oscuro' : 'Claro'}</p>
      <button onClick={toggleTheme}>
        {isDark ? '☀️ Cambiar a Claro' : '🌙 Cambiar a Oscuro'}
      </button>
    </div>
  )
}
```

### Aplicar Estilos Condicionales
```jsx
import { useTheme } from '@/context/ThemeContext'

export default function Card() {
  const { isDark } = useTheme()

  return (
    <div style={{
      background: isDark ? '#121216' : '#ffffff',
      color: isDark ? '#fafafa' : '#111827'
    }}>
      Contenido
    </div>
  )
}
```

### Variables CSS por Tema
Las variables CSS se actualizan automáticamente con el tema.

**Tema Oscuro:**
- `--color-bg`: #09090b
- `--color-card`: #121216
- `--text-primary`: #fafafa

**Tema Claro:**
- `--color-bg`: #f9fafb
- `--color-card`: #ffffff
- `--text-primary`: #111827

Ver `src/styles/variables.css` para todas las variables.

---

## 🎨 Crear Nueva Página

1. Crear carpeta: `src/pages/NombrePagina/`
2. Crear archivos:
   - `NombrePaginaPage.jsx`
   - `NombrePagina.css`

3. Estructura básica:
```jsx
import Loading from '@/components/Loading'
import './NombrePagina.css'
import { useEffect, useState } from 'react'

export default function NombrePaginaPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState(null)

  useEffect(() => {
    // Cargar datos
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setIsLoading(true)
      // API call aquí
      setData(result)
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) return <Loading label="Cargando..." />

  return (
    <div className="nombre-pagina-container">
      {/* Contenido aquí */}
    </div>
  )
}
```

4. Agregar ruta en `src/App.jsx`:
```jsx
<Route path="/mi-pagina" element={<NombrePaginaPage />} />
```

---

## 🧩 Crear Nuevo Componente

1. Crear en `src/components/NombreComponente.jsx`
2. Crear estilos en `src/components/NombreComponente.css`

Estructura básica:
```jsx
import './NombreComponente.css'

export default function NombreComponente({ prop1, prop2 }) {
  return (
    <div className="nombre-componente">
      {/* Contenido */}
    </div>
  )
}
```

---

## 🌐 Contextos Disponibles

### ToastContext - Notificaciones
```jsx
import { useToast } from '@/context/ToastContext'

const { showToast } = useToast()

showToast('Éxito', 'tipo-success')
showToast('Error', 'tipo-error')
showToast('Advertencia', 'tipo-warning')
```

### NegocioContext - Estado del Negocio
```jsx
import { useNegocio } from '@/context/NegocioContext'

const { negocio, setNegocio } = useNegocio()
```

### ThemeContext - Tema Actual
```jsx
import { useTheme } from '@/context/ThemeContext'

const { isDark, toggleTheme } = useTheme()
```

---

## 🎣 Hooks Personalizados

### usePermisos - Obtener Módulos
```jsx
import { usePermisos } from '@/hooks/usePermisos'

const { modulos, loading } = usePermisos()
```

---

## 🔌 API y HTTP

### Usar Client HTTP
```jsx
import api from '@/lib/api'

// GET
const { data } = await api.get('/endpoint')

// POST
const { data } = await api.post('/endpoint', payload)

// PUT
const { data } = await api.put('/endpoint/:id', payload)

// DELETE
await api.delete('/endpoint/:id')
```

---

## 📝 Convenciones de Código

### Nombres
- **Componentes**: PascalCase (`Button`, `Modal`)
- **Archivos**: PascalCase (`Button.jsx`, `LoginPage.jsx`)
- **Variables**: camelCase (`isLoading`, `userData`)
- **CSS Classes**: kebab-case (`.button-primary`, `.modal-content`)

### Estructura de Componente
```jsx
import { useState } from 'react'
import './ComponentName.css'

export default function ComponentName({ prop1, prop2 = 'default' }) {
  const [state, setState] = useState(null)

  const handleEvent = () => {
    // Lógica
  }

  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  )
}
```

### Estructura de Página
```jsx
import { useEffect, useState } from 'react'
import Loading from '@/components/Loading'
import './PageName.css'

export default function PageNamePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setIsLoading(true)
      // API call
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) return <Loading label="Cargando..." />
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="page-name-container">
      {/* Contenido */}
    </div>
  )
}
```

---

## 🐛 Debugging

### Console Logs
Usa formato consistente:
```jsx
console.log("[v0] Loading data:", data)
console.error("[v0] Error occurred:", error)
```

### Ver Estado de Temas
```jsx
// En consola del navegador
document.documentElement.className // Muestra 'dark-theme' o 'light-theme'
localStorage.getItem('theme') // Muestra tema guardado
```

---

## 📚 Recursos

- **Rutas del Proyecto**: `PROJECT_STRUCTURE.md`
- **Variables CSS**: `src/styles/variables.css`
- **Contextos**: `src/context/`
- **Componentes**: `src/components/`
- **Páginas**: `src/pages/`

---

## ✅ Checklist para Nueva Feature

- [ ] Crear componente/página con estructura correcta
- [ ] Agregar estilos CSS
- [ ] Agregar tipos/props correctos
- [ ] Usar contextos necesarios
- [ ] Manejar loading con componente Loading
- [ ] Manejar errores
- [ ] Probar en tema claro y oscuro
- [ ] Agregar a rutas si es página
- [ ] Hacer commit con mensaje descriptivo

---

## 🚨 Troubleshooting

### El tema no cambia
- Verificar que estés dentro de `ThemeProvider`
- Revisar que localStorage esté habilitado
- Verificar clase en `document.documentElement`

### Loading no aparece
- Verificar que el estado `isLoading` sea true
- Revisar que importes correctamente el componente
- Verificar que uses `Loading` o `<Loading fullPage />`

### Estilos no aplican
- Verificar que el CSS esté importado
- Revisar nombres de clases
- Usar DevTools para inspeccionar elementos

---

¡Feliz desarrollo! 🎉
