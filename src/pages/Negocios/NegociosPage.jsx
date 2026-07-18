import { useState } from 'react'
import { useCrud } from '../../lib/useCrud'
import { useFeedback } from '../../lib/useFeedback'
import { parseApiError } from '../../lib/api'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import Input from '../../components/Input'
import Button from '../../components/Button'
import ErrorBanner from '../../components/ErrorBanner'
import SuccessBanner from '../../components/SuccessBanner'
import './Negocios.css'

const FORM_VACIO = {
  nombre: '',
  direccion: '',
  horario: '',
  tipoNegocioId: '',
  franquiciaId: '',
}

export default function NegociosPage() {
  const { items, loading, error, create, update, remove } = useCrud('/negocios')
  const { items: tipos } = useCrud('/negocios/tipos')
  const { items: franquicias } = useCrud('/franquicias')

  const [modalAbierto, setModalAbierto] = useState(false)
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState(FORM_VACIO)
  const [formError, setFormError] = useState(null)
  const [successMessage, setSuccessMessage] = useFeedback()

  const abrirCrear = () => {
    setEditando(null)
    setForm(FORM_VACIO)
    setFormError(null)
    setModalAbierto(true)
  }

  const abrirEditar = (negocio) => {
    setEditando(negocio)
    setForm({
      nombre: negocio.nombre,
      direccion: negocio.direccion ?? '',
      horario: negocio.horario ?? '',
      tipoNegocioId: String(negocio.tipoNegocioId),
      franquiciaId: negocio.franquiciaId ? String(negocio.franquiciaId) : '',
    })
    setFormError(null)
    setModalAbierto(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError(null)
    const payload = {
      ...form,
      tipoNegocioId: Number(form.tipoNegocioId),
      franquiciaId: form.franquiciaId ? Number(form.franquiciaId) : null,
    }
    try {
      if (editando) {
        await update(editando.id, payload)
        setSuccessMessage('Negocio actualizado correctamente.')
      } else {
        await create(payload)
        setSuccessMessage('Negocio creado correctamente.')
      }
      setModalAbierto(false)
    } catch (err) {
      setFormError(parseApiError(err, 'No se pudo guardar el negocio'))
    }
  }

  const handleEliminar = async (negocio) => {
    if (!window.confirm(`¿Eliminar el negocio "${negocio.nombre}"?`)) return
    await remove(negocio.id)
    setSuccessMessage('Negocio eliminado correctamente.')
  }

  const columns = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'codigoNegocio', label: 'Código (autogenerado)' },
    { key: 'tipo', label: 'Tipo', render: (row) => row.tipoNegocio?.nombre },
    {
      key: 'franquicia',
      label: 'Franquicia',
      render: (row) =>
        row.franquicia ? (
          <span className="negocios-badge-franquicia">{row.franquicia.nombre}</span>
        ) : (
          <span className="negocios-badge-independiente">Independiente</span>
        ),
    },
    { key: 'direccion', label: 'Dirección' },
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
    <section className="negocios-page">
      <h1>Negocios</h1>
      <p className="negocios-subtitle">
        Alta y edición de negocios/sedes, con formulario dinámico según tipo de negocio.
      </p>

      <div className="module-toolbar">
        <Button onClick={abrirCrear}>Nuevo negocio</Button>
      </div>

      {loading && <p>Cargando...</p>}
      <ErrorBanner error={error} />
      <SuccessBanner message={successMessage} />
      {!loading && !error && <Table columns={columns} rows={items} />}

      <Modal open={modalAbierto} onClose={() => setModalAbierto(false)}>
        <h2>{editando ? 'Editar negocio' : 'Nuevo negocio'}</h2>
        <form className="module-form" onSubmit={handleSubmit}>
          <Input
            label="Nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
          <label className="input-field">
            <span>Tipo de negocio</span>
            <select
              value={form.tipoNegocioId}
              onChange={(e) => setForm({ ...form, tipoNegocioId: e.target.value })}
              required
            >
              <option value="" disabled>
                Selecciona un tipo
              </option>
              {tipos.map((tipo) => (
                <option key={tipo.id} value={tipo.id}>
                  {tipo.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="input-field">
            <span>Franquicia (opcional)</span>
            <select
              value={form.franquiciaId}
              onChange={(e) => setForm({ ...form, franquiciaId: e.target.value })}
            >
              <option value="">Independiente (sin franquicia)</option>
              {franquicias.map((franquicia) => (
                <option key={franquicia.id} value={franquicia.id}>
                  {franquicia.nombre}
                </option>
              ))}
            </select>
          </label>
          <Input
            label="Dirección"
            value={form.direccion}
            onChange={(e) => setForm({ ...form, direccion: e.target.value })}
          />
          <Input
            label="Horario"
            value={form.horario}
            onChange={(e) => setForm({ ...form, horario: e.target.value })}
          />
          <ErrorBanner error={formError} />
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
