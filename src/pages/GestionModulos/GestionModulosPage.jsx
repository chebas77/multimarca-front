import { useState, useEffect } from 'react'
import { useCrud } from '../../lib/useCrud'
import api from '../../lib/api'
import Modal from '../../components/Modal'
import Input from '../../components/Input'
import Button from '../../components/Button'
import ModuleCard from '../../components/ModuleCard'
import './GestionModulos.css'

const FORM_MODULO_VACIO = { nombre: '', descripcion: '', icono: '', orden: 0 }
const FORM_ENDPOINT_VACIO = { path: '', metodo: 'GET', descripcion: '' }

export default function GestionModulosPage() {
  const {
    items: modulos,
    loading: loadingModulos,
    create: crearModulo,
    reload: reloadModulos,
  } = useCrud('/modulos-endpoints/modulos')

  const {
    items: endpoints,
    loading: loadingEndpoints,
    create: crearEndpoint,
    reload: reloadEndpoints,
  } = useCrud('/modulos-endpoints/endpoints')

  const [modalAbierto, setModalAbierto] = useState(false)
  const [tipoModal, setTipoModal] = useState(null) // 'modulo' o 'endpoint'
  const [formModulo, setFormModulo] = useState(FORM_MODULO_VACIO)
  const [formEndpoint, setFormEndpoint] = useState(FORM_ENDPOINT_VACIO)
  const [estadosEndpoints, setEstadosEndpoints] = useState({})

  // Inicializar estados de endpoints
  useEffect(() => {
    const estados = {}
    endpoints.forEach((ep) => {
      estados[ep.id] = ep.activo
    })
    setEstadosEndpoints(estados)
  }, [endpoints])

  // MÓDULOS
  const abrirModalModulo = () => {
    setTipoModal('modulo')
    setFormModulo(FORM_MODULO_VACIO)
    setModalAbierto(true)
  }

  const handleSubmitModulo = async (e) => {
    e.preventDefault()
    try {
      await crearModulo(formModulo)
      setModalAbierto(false)
    } catch {
      // toast global ya mostró el error
    }
  }

  // ENDPOINTS
  const abrirModalEndpoint = () => {
    setTipoModal('endpoint')
    setFormEndpoint(FORM_ENDPOINT_VACIO)
    setModalAbierto(true)
  }

  const handleSubmitEndpoint = async (e) => {
    e.preventDefault()
    try {
      await crearEndpoint(formEndpoint)
      setModalAbierto(false)
    } catch {
      // toast global ya mostró el error
    }
  }

  const handleToggleEndpoint = async (endpointId, nuevoEstado) => {
    try {
      const endpoint = endpoints.find((ep) => ep.id === endpointId)
      await api.put(`/modulos-endpoints/endpoints/${endpointId}`, {
        ...endpoint,
        activo: nuevoEstado,
      })
      setEstadosEndpoints((prev) => ({
        ...prev,
        [endpointId]: nuevoEstado,
      }))
      reloadEndpoints()
    } catch (err) {
      console.error('Error al actualizar endpoint:', err)
    }
  }

  const handleRelacionarEndpoint = async (moduloId, endpointId) => {
    try {
      await api.post('/modulos-endpoints/relacionar', { moduloId, endpointId })
      reloadModulos()
    } catch (err) {
      console.error('Error al relacionar:', err)
    }
  }

  const handleDesrelacionarEndpoint = async (moduloId, endpointId) => {
    try {
      await api.post('/modulos-endpoints/desrelacionar', { moduloId, endpointId })
      reloadModulos()
    } catch (err) {
      console.error('Error al desrelacionar:', err)
    }
  }

  return (
    <section className="gestion-modulos-page">
      <div className="gestion-header">
        <div>
          <h1>Gestión de Módulos y Endpoints</h1>
          <p className="gestion-modulos-subtitle">
            Administra los módulos del frontend y sus endpoints.
          </p>
        </div>
        <div className="gestion-modulos-toolbar">
          <Button onClick={abrirModalModulo}>+ Crear módulo</Button>
          <Button onClick={abrirModalEndpoint} variant="secondary">
            + Crear endpoint
          </Button>
        </div>
      </div>

      {/* Listado de Módulos con Endpoints */}
      <div className="modulos-endpoints-list">
        {loadingModulos ? (
          <div className="empty-state">Cargando módulos...</div>
        ) : modulos.length === 0 ? (
          <div className="empty-state">
            <p>📦 No hay módulos configurados</p>
            <p>Crea un módulo para empezar a gestionar endpoints</p>
          </div>
        ) : (
          modulos.map((modulo) => {
            const moduloEndpoints = endpoints.filter((ep) =>
              modulo.endpoints?.some((rel) => rel.endpointId === ep.id),
            )
            return (
              <ModuleCard
                key={modulo.id}
                module={modulo}
                endpoints={moduloEndpoints}
                loading={loadingEndpoints}
              />
            )
          })
        )}
      </div>

      {/* Modal Crear Módulo */}
      <Modal
        open={modalAbierto && tipoModal === 'modulo'}
        onClose={() => setModalAbierto(false)}
      >
        <h2>Crear módulo de frontend</h2>
        <form className="module-form" onSubmit={handleSubmitModulo}>
          <Input
            label="Nombre"
            value={formModulo.nombre}
            onChange={(e) => setFormModulo({ ...formModulo, nombre: e.target.value })}
            required
          />
          <Input
            label="Descripción"
            value={formModulo.descripcion}
            onChange={(e) => setFormModulo({ ...formModulo, descripcion: e.target.value })}
          />
          <Input
            label="Icono"
            value={formModulo.icono}
            onChange={(e) => setFormModulo({ ...formModulo, icono: e.target.value })}
          />
          <Input
            label="Orden"
            type="number"
            value={formModulo.orden}
            onChange={(e) => setFormModulo({ ...formModulo, orden: Number(e.target.value) })}
          />
          <div className="module-form-actions">
            <Button variant="secondary" type="button" onClick={() => setModalAbierto(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Crear Endpoint */}
      <Modal
        open={modalAbierto && tipoModal === 'endpoint'}
        onClose={() => setModalAbierto(false)}
      >
        <h2>Crear endpoint</h2>
        <form className="module-form" onSubmit={handleSubmitEndpoint}>
          <Input
            label="Path (ej: /api/usuarios)"
            value={formEndpoint.path}
            onChange={(e) => setFormEndpoint({ ...formEndpoint, path: e.target.value })}
            required
          />
          <label className="input-field">
            <span>Método HTTP</span>
            <select
              value={formEndpoint.metodo}
              onChange={(e) => setFormEndpoint({ ...formEndpoint, metodo: e.target.value })}
              required
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
              <option value="PATCH">PATCH</option>
            </select>
          </label>
          <Input
            label="Descripción"
            value={formEndpoint.descripcion}
            onChange={(e) => setFormEndpoint({ ...formEndpoint, descripcion: e.target.value })}
          />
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
