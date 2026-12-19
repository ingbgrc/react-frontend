import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { obtener } from '../api.js'
import EstadoOrden from '../components/EstadoOrden.jsx'

function OrdenDetallePagina() {
  const { id } = useParams()
  const [orden, setOrden] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true
    setOrden(null)
    setError(null)

    obtener('ordenes', id)
      .then((data) => {
        if (activo) setOrden(data)
      })
      .catch(() => {
        if (activo) setError(`Orden ${id} no existe`)
      })

    return () => {
      activo = false
    }
  }, [id])

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Orden #{id}</h1>
        <Link className="btn btn-outline-secondary" to="/ordenes">
          Volver a órdenes
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!error && !orden && <p>Cargando...</p>}

      {orden && (
        <>
          <div className="card card-body mb-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="fw-semibold">Estado:</span>
              <EstadoOrden estado={orden.estado} />
            </div>
            <p className="mb-1">
              <strong>Cliente:</strong> {orden.cliente?.nombre ?? '—'} (
              {orden.cliente?.email ?? '—'})
            </p>
            <p className="mb-0">
              <strong>Fecha:</strong>{' '}
              {new Date(orden.fecha).toLocaleString('es-EC')}
            </p>
          </div>

          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Producto</th>
                <th className="text-end">Cantidad</th>
                <th className="text-end">Precio unitario</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {(orden.items ?? []).map((item, idx) => {
                const precioUnitario = Number(item.precioUnitario) || 0
                const cantidad = Number(item.cantidad) || 0
                const subtotal = precioUnitario * cantidad
                return (
                  <tr key={item.id ?? `${item.producto?.id ?? 'item'}-${idx}`}>
                    <td>{item.producto?.nombre ?? '—'}</td>
                    <td className="text-end">{cantidad}</td>
                    <td className="text-end">{precioUnitario.toFixed(2)}</td>
                    <td className="text-end">{subtotal.toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="3" className="text-end">
                  Total
                </th>
                <th className="text-end">{Number(orden.total).toFixed(2)}</th>
              </tr>
            </tfoot>
          </table>
        </>
      )}
    </>
  )
}

export default OrdenDetallePagina