/**
 * Tabla genérica y "tonta": no conoce el dominio, solo pinta columns/rows.
 * columns: [{ key, label, render?: (row) => node }]
 */
export default function Table({ columns, rows, emptyMessage = 'No hay registros todavía.' }) {
  if (!rows.length) {
    return <p>{emptyMessage}</p>
  }

  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            {columns.map((col) => (
              <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
