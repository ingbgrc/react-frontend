import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { listar, cancelarOrden } from '../api.js'
import EstadoOrden from '../components/EstadoOrden.jsx'

function OrdenesPagina() {
  const [ordenes, setOrdenes] = useState([])
  const [clientes, setClientes] = useState([])
  const [clienteId, setClienteId] = useState('')
  const [aviso, setAviso] = useState(null)

  async function cargar() {
    try {
      const ruta = clienteId ? `ordenes?clienteId=${clienteId}` : 'ordenes'
      setOrdenes(await listar(ruta))
    } catch (e) {
      setAviso({ tipo: 'danger', texto: e.message })
    }
  }

  // Los clientes, para el filtro: una sola vez
  useEffect(() => {
    listar('clientes')
      .then(setClientes)
      .catch((e) => setAviso({ tipo: 'danger', texto: e.message }))
  }, [])

  // Las órdenes: al aparecer y cada vez que cambia el filtro
  useEffect(() => {
    cargar()
  }, [clienteId])

  async function cancelar(orden) {
    if (
      !window.confirm(
        `¿Cancelar la orden ${orden.id}? El stock vuelve a los productos.`
      )
    ) {
      return
    }
    try {
      await cancelarOrden(orden.id)
      setAviso({ tipo: 'success', texto: `Orden ${orden.id} cancelada.` })
      await cargar()
    } catch (e) {
      setAviso({
        tipo: 'danger',
        texto: `No se pudo cancelar la orden ${orden.id}: ${e.message}`,
      })
    }
  }

  const ordenadas = [...ordenes].sort((a, b) => b.id - a.id) // la más nueva primero
  const totalCreadas = ordenes
    .filter((o) => o.estado === 'CREADA')
    .reduce((suma, o) => suma + (Number(o.total) || 0), 0)

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Órdenes de compra</h1>
        <Link className="btn btn-primary" to="/ordenes/nueva">
          Nueva orden
        </Link>
      </div>

      {aviso && (
        <div className={`alert alert-${aviso.tipo}`} role="alert">
          {aviso.texto}
        </div>
      )}

      <div className="card text-bg-success mb-3">
        <div className="card-body py-2 d-flex justify-content-between align-items-center">
          <span className="small">Total órdenes CREADAS</span>
          <span className="fs-5 fw-bold">{totalCreadas.toFixed(2)}</span>
        </div>
      </div>

      <label className="form-label" htmlFor="filtro-cliente">
        Filtrar por cliente
      </label>
      <select
        id="filtro-cliente"
        className="form-select mb-3"
        value={clienteId}
        onChange={(e) => setClienteId(e.target.value)}
      >
        <option value="">Todos los clientes</option>
        {clientes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </select>

      {ordenadas.length === 0 ? (
        <p className="text-muted">No hay órdenes.</p>
      ) : (
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Id</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th className="text-end">Líneas</th>
              <th className="text-end">Total</th>
              <th>Estado</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ordenadas.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.cliente?.nombre ?? '—'}</td>
                <td>{new Date(o.fecha).toLocaleString('es-EC')}</td>
                <td className="text-end">{o.items?.length ?? 0}</td>
                <td className="text-end">{Number(o.total).toFixed(2)}</td>
                <td>
                  <EstadoOrden estado={o.estado} />
                </td>
                <td className="text-end">
                  <Link
                    className="btn btn-sm btn-outline-primary me-2"
                    to={`/ordenes/${o.id}`}
                  >
                    Ver
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    disabled={o.estado === 'CANCELADA'}
                    onClick={() => cancelar(o)}
                  >
                    Cancelar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

export default OrdenesPagina