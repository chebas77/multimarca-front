import { useState } from 'react'
import { useCrud } from '../../lib/useCrud'
import { useConfirm } from '../../context/ConfirmContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Input from '../../components/Input'
import Button from '../../components/Button'
import './Usuarios.css'

const FORM_VACIO = { nombre: '', email: '', dni: '', password: '', rolId: '' }

export default function UsuariosPage() {
  const { items, loading, error, create, update, remove } = useCrud('/usuarios')
  const { items: roles } = useCrud('/usuarios/roles')
  const confirmar = useConfirm()

  const [modalAbierto, setModalAbierto] = useState(false)
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState(FORM_VACIO)

  const abrirCrear = () => {
    setEditando(null)
    setForm(FORM_VACIO)
    setModalAbierto(true)
  }

  const abrirEditar = (usuario) => {
    setEditando(usuario)
    setForm({
      nombre: usuario.nombre,
      email: usuario.email,
      dni: usuario.dni,
      password: '',
      rolId: usuario.rolId ? String(usuario.rolId) : '',
    })
    setModalAbierto(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      nombre: form.nombre,
      email: form.email,
      dni: form.dni,
      rolId: form.rolId ? Number(form.rolId) : null,
    }
    if (form.password) {
      payload.password = form.password
    }

    try {
      if (editando) {
        await update(editando.id, payload)
      } else {
        await create(payload)
      }
      setModalAbierto(false)
    } catch {
      // el toast global ya mostró el error (interceptor de axios, src/lib/api.js)
    }
  }

  const handleEliminar = async (usuario) => {
    if (!(await confirmar(`¿Eliminar al usuario "${usuario.nombre}"?`))) return
    try {
      await remove(usuario.id)
    } catch {
      // el toast global ya mostró el error
    }
  }

  const columns = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'email', label: 'Email' },
    { key: 'dni', label: 'DNI' },
    {
      key: 'rol',
      label: 'Rol',
      render: (row) =>
        row.rol ? (
          <span className="usuarios-rol-badge">{row.rol.nombre}</span>
        ) : (
          <span className="usuarios-sin-rol">Sin rol de plataforma</span>
        ),
    },
    {
      key: 'acciones',
      label: 'Acciones',
      render: (row) => (
        <div className="data-table-actions">
          <Button variant="secondary" onClick={() => abrirEditar(row)}>
            Editar
          </Button>
          <Button variant="danger" onClick={() => handleEliminar(row)}>
            Eliminar
          </Button>
        </div>
      ),
    },
  ]

  return (
    <section className="usuarios-page">
      <h1>Usuarios</h1>
      <p className="usuarios-subtitle">
        Gestión de usuarios y su rol de plataforma (el rol por negocio/franquicia se asigna aparte).
      </p>

      <div className="module-toolbar">
        <Button onClick={abrirCrear}>Nuevo usuario</Button>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p>{error.message}</p>}
      {!loading && !error && <Table columns={columns} rows={items} />}

      <Modal open={modalAbierto} onClose={() => setModalAbierto(false)}>
        <h2>{editando ? 'Editar usuario' : 'Nuevo usuario'}</h2>
        <form className="module-form" onSubmit={handleSubmit}>
          <Input
            label="Nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Input
            label="DNI"
            value={form.dni}
            onChange={(e) => setForm({ ...form, dni: e.target.value })}
            required
          />
          <Input
            label={editando ? 'Nueva contraseña' : 'Contraseña'}
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required={!editando}
          />
          {editando && (
            <p className="usuarios-form-hint">Dejar en blanco para mantener la contraseña actual.</p>
          )}
          <label className="input-field">
            <span>Rol de plataforma (opcional)</span>
            <select
              value={form.rolId}
              onChange={(e) => setForm({ ...form, rolId: e.target.value })}
            >
              <option value="">Sin rol de plataforma</option>
              {roles.map((rol) => (
                <option key={rol.id} value={rol.id}>
                  {rol.nombre}
                </option>
              ))}
            </select>
          </label>
          <div className="module-form-actions">
            <Button variant="secondary" type="button" onClick={() => setModalAbierto(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </Modal>
    </section>
  )
}
