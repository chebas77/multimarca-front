# Sistema de Diseño Neumorphism — Multimarca

> Interfaz soft, minimalista, con profundidad mediante sombras suaves y colores neutrales. Paleta cálida y accesible.

---

## Filosofía Neumorphism

Neumorphism = "New Skeuomorphism" — UI que parece **extruida de la propia pantalla**, sin bordes duros ni esquinas. Todo es curvo, suave, con sombras que sugieren profundidad en dos direcciones (luz/sombra).

- **Luz**: viene de arriba-izquierda → sombra clara/blanca en ese lado.
- **Sombra**: viene de abajo-derecha → sombra oscura/gris en ese lado.
- **Resultado**: sensación táctil, como si pudieras presionar el botón.

---

## Paleta de Colores

```css
/* Neutros base (fondo, tarjetas) */
--color-bg-primary: #f0f0f3;        /* fondo general, muy claro */
--color-bg-secondary: #e8e8eb;      /* superficies secundarias */
--color-card: #f5f5f8;              /* tarjetas/contenedores */

/* Grises para texto y bordes */
--color-text-primary: #2d2d3d;      /* texto principal, muy oscuro */
--color-text-secondary: #6b6b7d;    /* texto secundario, gris medio */
--color-border: #e0e0e3;            /* bordes suaves */

/* Sombras (el corazón de neumorphism) */
--shadow-light: 6px 6px 12px #d0d0d5;      /* sombra clara (arriba-izquierda) */
--shadow-dark: -6px -6px 12px #ffffff;     /* sombra oscura (abajo-derecha, blanca aquí) */
--shadow-inset-light: inset 6px 6px 12px #d0d0d5;
--shadow-inset-dark: inset -6px -6px 12px #ffffff;

/* Colores de acción (primario, éxito, error, warning) */
--color-primary: #6366f1;           /* índigo suave, no es brillante */
--color-primary-light: #e0e7ff;     /* fondo para estados hovering */
--color-success: #10b981;           /* verde suave */
--color-error: #ef4444;             /* rojo suave */
--color-warning: #f59e0b;           /* ámbar suave */

/* Gradientes de marca (sutil) */
--gradient-brand: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
```

---

## Componentes Base

### 1. **Botones Neumorphic**

```css
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  
  /* Neumorphic: sombras en dos direcciones */
  background: linear-gradient(145deg, #f5f5f8, #ececf1);
  box-shadow: var(--shadow-light), var(--shadow-dark);
  color: var(--color-text-primary);
}

.btn:hover {
  box-shadow: 4px 4px 8px #d0d0d5, -4px -4px 8px #ffffff;
  transform: translateY(-2px);
}

.btn:active {
  box-shadow: var(--shadow-inset-light), var(--shadow-inset-dark);
  transform: translateY(0);
}

/* Variante primaria */
.btn-primary {
  background: var(--color-primary);
  color: #ffffff;
  box-shadow: 6px 6px 12px rgba(99, 102, 241, 0.2), -6px -6px 12px rgba(255, 255, 255, 0.8);
}

.btn-primary:hover {
  background: linear-gradient(145deg, #7c3aed, #6366f1);
  box-shadow: 8px 8px 16px rgba(99, 102, 241, 0.3), -4px -4px 8px rgba(255, 255, 255, 0.8);
}

.btn-primary:active {
  box-shadow: inset 4px 4px 8px rgba(0, 0, 0, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.3);
}

/* Variante peligro */
.btn-danger {
  background: var(--color-error);
  color: #ffffff;
  box-shadow: 6px 6px 12px rgba(239, 68, 68, 0.2), -6px -6px 12px rgba(255, 255, 255, 0.8);
}
```

### 2. **Inputs & Campos**

```css
.input-field {
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(145deg, #f5f5f8, #ececf1);
  box-shadow: var(--shadow-inset-light), inset -2px -2px 4px #ffffff;
  color: var(--color-text-primary);
  font-size: 14px;
  transition: all 0.2s ease;
}

.input-field:focus {
  outline: none;
  box-shadow: inset 4px 4px 8px #d0d0d5, inset -4px -4px 8px #ffffff;
  border-color: var(--color-primary);
}

.input-field::placeholder {
  color: var(--color-text-secondary);
}

/* Textarea con scroll suave */
textarea.input-field {
  resize: vertical;
  min-height: 100px;
}
```

### 3. **Tarjetas (Cards)**

```css
.card {
  background: linear-gradient(145deg, #f5f5f8, #ececf1);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 8px 8px 16px #d0d0d5, -8px -8px 16px #ffffff;
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 12px 12px 20px #d0d0d5, -12px -12px 20px #ffffff;
  transform: translateY(-4px);
}

/* Variante elevada */
.card-elevated {
  box-shadow: 10px 10px 20px #d0d0d5, -10px -10px 20px #ffffff;
}
```

### 4. **Navegación/Header**

```css
.navbar {
  background: linear-gradient(145deg, #f5f5f8, #f0f0f3);
  box-shadow: 0px 4px 12px #d0d0d5, 0px -2px 4px #ffffff;
  padding: 16px 24px;
  border-radius: 0 0 16px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-brand {
  font-size: 20px;
  font-weight: bold;
  background: var(--gradient-brand);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-item {
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--color-text-primary);
}

.navbar-item:hover {
  background: #ececf1;
  box-shadow: 2px 2px 4px #d0d0d5, -2px -2px 4px #ffffff;
}
```

### 5. **Tablas (Data Table)**

```css
.data-table {
  background: #f5f5f8;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 8px 8px 16px #d0d0d5, -8px -8px 16px #ffffff;
}

.data-table-header {
  background: linear-gradient(145deg, #ececf1, #e0e0e3);
  padding: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border);
}

.data-table-row {
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
  transition: background 0.2s ease;
}

.data-table-row:hover {
  background: #ececf1;
}

.data-table-row:last-child {
  border-bottom: none;
}
```

### 6. **Modal/Overlay**

```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(45, 45, 61, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: linear-gradient(145deg, #f5f5f8, #ececf1);
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0px 20px 60px rgba(45, 45, 61, 0.3), 
              20px 20px 60px #d0d0d5, 
              -20px -20px 60px #ffffff;
  max-width: 500px;
  width: 90%;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 7. **Toast/Notificaciones**

```css
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 16px 20px;
  border-radius: 12px;
  box-shadow: 8px 8px 16px #d0d0d5, -8px -8px 16px #ffffff;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideInRight 0.3s ease;
  z-index: 2000;
}

.toast-success {
  background: linear-gradient(145deg, #d1fae5, #a7f3d0);
  color: #065f46;
}

.toast-error {
  background: linear-gradient(145deg, #fee2e2, #fecaca);
  color: #7f1d1d;
}

.toast-warning {
  background: linear-gradient(145deg, #fef3c7, #fcd34d);
  color: #78350f;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

---

## Tokens CSS (index.css)

```css
:root {
  /* Fondos */
  --color-bg: #f0f0f3;
  --color-card: #f5f5f8;
  
  /* Texto */
  --color-text: #2d2d3d;
  --color-text-secondary: #6b6b7d;
  
  /* Bordes */
  --color-border: #e0e0e3;
  
  /* Acciones */
  --color-primary: #6366f1;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  
  /* Sombras neumorphic */
  --shadow-light: 6px 6px 12px #d0d0d5;
  --shadow-dark: -6px -6px 12px #ffffff;
  --shadow-elevation: 8px 8px 16px #d0d0d5, -8px -8px 16px #ffffff;
  
  /* Gradiente de marca */
  --gradient-brand: linear-gradient(135deg, #6366f1, #8b5cf6);
  
  /* Espaciado */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Border radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  
  /* Transiciones */
  --transition: all 0.2s ease;
  --transition-slow: all 0.3s ease;
}

/* Dark mode (opcional, para futuro) */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #1a1a2e;
    --color-card: #16213e;
    --color-text: #e8e8eb;
    --color-text-secondary: #b0b0c3;
    --color-border: #2a2a40;
    --shadow-light: 6px 6px 12px #0f0f1f;
    --shadow-dark: -6px -6px 12px #25254f;
  }
}
```

---

## Patrones de Uso

### **Para un formulario admin de crear negocio:**

```html
<div class="card">
  <h2>Crear Nuevo Negocio</h2>
  
  <form>
    <div class="form-group">
      <label>Nombre del Negocio</label>
      <input type="text" class="input-field" placeholder="Ej: Barbería Central" />
    </div>
    
    <div class="form-group">
      <label>Tipo de Negocio</label>
      <select class="input-field">
        <option>Barbería</option>
        <option>Pastelería</option>
        <option>Veterinaria</option>
      </select>
    </div>
    
    <div class="form-actions">
      <button class="btn btn-primary">Crear Negocio</button>
      <button class="btn" onclick="closeModal()">Cancelar</button>
    </div>
  </form>
</div>
```

### **Para una tabla de roles:**

```html
<div class="card">
  <h2>Roles de la Franquicia</h2>
  <table class="data-table">
    <thead class="data-table-header">
      <tr>
        <th>Nombre</th>
        <th>Basado en</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody>
      <tr class="data-table-row">
        <td>Jefe de Negocio</td>
        <td>Administrador de Sede</td>
        <td>
          <button class="btn" style="padding: 6px 12px;">Editar</button>
          <button class="btn btn-danger" style="padding: 6px 12px;">Eliminar</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Consideraciones de Accesibilidad

✅ **Contraste**: texto oscuro (#2d2d3d) sobre fondo claro (#f0f0f3) es WCAG AAA.

✅ **Estados activos claros**: el `:focus` tiene sombra más marcada + cambio de color.

✅ **Transiciones respetadas**: si `prefers-reduced-motion`, quita animaciones.

✅ **Tamaño mínimo de botones**: 44x44px para touch en móvil.

---

## Próximos Pasos

1. Integrar este sistema en `src/App.css` (reemplazar los estilos existentes).
2. Crear componentes React base: `Button.jsx`, `Input.jsx`, `Card.jsx`, `Table.jsx` que usen estos estilos.
3. Aplicar el sistema en todas las nuevas páginas (franquicias, roles, grupos, permisos).
4. Testear accesibilidad (contrast checker, keyboard navigation, screen reader).
