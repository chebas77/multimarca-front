import { useCrud } from '../../lib/useCrud'
import Table from '../../components/Table'
import './Sesiones.css'

export default function SesionesPage() {
  const { items: sesionesActivas, loading: loadingActivas, error: errorActivas } = useCrud(
    '/sesiones',
  )
  const { items: logs, loading: loadingLogs, error: errorLogs } = useCrud('/sesiones/logs')

  const columnasActivas = [
    { key: 'usuario.nombre', label: 'Usuario', render: (row) => row.usuario?.nombre },
    { key: 'usuario.dni', label: 'DNI', render: (row) => row.usuario?.dni },
    { key: 'usuario.email', label: 'Email', render: (row) => row.usuario?.email },
    {
      key: 'iniciadaEn',
      label: 'Iniciada',
      render: (row) => new Date(row.iniciadaEn).toLocaleString('es-AR'),
    },
    {
      key: 'ultimaActividad',
      label: 'Última actividad',
      render: (row) => new Date(row.ultimaActividad).toLocaleString('es-AR'),
    },
  ]

  const columnasLogs = [
    { key: 'usuario.nombre', label: 'Usuario', render: (row) => row.usuario?.nombre },
    { key: 'usuario.dni', label: 'DNI', render: (row) => row.usuario?.dni },
    { key: 'evento', label: 'Evento' },
    {
      key: 'ocurridoEn',
      label: 'Fecha',
      render: (row) => new Date(row.ocurridoEn).toLocaleString('es-AR'),
    },
  ]

  return (
    <section className="sesiones-page">
      <h1>Sesiones</h1>
      <p className="sesiones-subtitle">Monitoreo de sesiones activas e historial de accesos.</p>

      <div className="sesiones-container">
        <div className="sesiones-section">
          <h2>Sesiones activas</h2>
          {loadingActivas && <p>Cargando...</p>}
          {errorActivas && <p className="error-text">{errorActivas.message}</p>}
          {!loadingActivas && !errorActivas && <Table columns={columnasActivas} rows={sesionesActivas} />}
        </div>

        <div className="sesiones-section">
          <h2>Historial</h2>
          {loadingLogs && <p>Cargando...</p>}
          {errorLogs && <p className="error-text">{errorLogs.message}</p>}
          {!loadingLogs && !errorLogs && <Table columns={columnasLogs} rows={logs} />}
        </div>
      </div>
    </section>
  )
}
