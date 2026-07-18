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
import './Franquicias.css'

const FORM_VACIO = { nombre: '' }

export default function FranquiciasPage() {
  const { items, loading, error, create, update, remove } = useCrud('/franquicias')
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

  const abrirEditar = (franquicia) => {
    setEditando(franquicia)
    setForm({ nombre: franquicia.nombre })
    setFormError(null)
    setModalAbierto(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError(null)
    try {
      if (editando) {
        await update(editando.id, form)
        setSuccessMessage('Franquicia actualizada correctamente.')
      } else {
        await create(form)
        setSuccessMessage('Franquicia creada correctamente.')
      }
      setModalAbierto(false)
    } catch (err) {
      setFormError(parseApiError(err, 'No se pudo guardar la franquicia'))
    }
  }

  const handleEliminar = async (franquicia) => {
    if (!window.confirm(`¿Eliminar la franquicia "${franquicia.nombre}"?`)) return
    await remove(franquicia.id)
    setSuccessMessage('Franquicia eliminada correctamente.')
  }

  const columns = [
    { key: 'nombre', label: 'Nombre' },
    {
      key: 'codigoFranquicia',
      label: 'Código (autogenerado)',
      render: (row) => <span className="franquicias-codigo">{row.codigoFranquicia}</span>,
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
    <section className="franquicias-page">
      <h1>Franquicias</h1>
      <p className="franquicias-subtitle">Agrupación de sedes bajo una misma marca.</p>

      <div className="module-toolbar">
        <Button onClick={abrirCrear}>Nueva franquicia</Button>
      </div>

      {loading && <p>Cargando...</p>}
      <ErrorBanner error={error} />
      <SuccessBanner message={successMessage} />
      {!loading && !error && <Table columns={columns} rows={items} />}

      <Modal open={modalAbierto} onClose={() => setModalAbierto(false)}>
        <h2>{editando ? 'Editar franquicia' : 'Nueva franquicia'}</h2>
        <form className="module-form" onSubmit={handleSubmit}>
          <Input
            label="Nombre"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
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
