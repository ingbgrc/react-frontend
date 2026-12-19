import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { listar, crear } from '../api.js'

function NuevaOrdenPagina() {
  const navigate = useNavigate()
  const [clientes, setClientes] = useState([])
  const [productos, setProductos] = useState([])
  const [clienteId, setClienteId] = useState('')
  const [productoId, setProductoId] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [lineas, setLineas] = useState([])
  const [aviso, setAviso] = useState(null)
  const [enviando, setEnviando] = useState(false)

  async function cargarProductos() {
    const lista = await listar('productos')
    setProductos([...lista].sort((a, b) => a.id - b.id)) // la API no garantiza el orden
  }

  useEffect(() => {
    listar('clientes').then(setClientes)
    cargarProductos()
  }, [])

  function buscarProducto(id) {
    return productos.find((p) => p.id === Number(id))
  }

  function agregarLinea() {
    if (!productoId) return
    const id = Number(productoId)
    const cant = Math.max(1, Number(cantidad) || 1)
    const existe = lineas.find((l) => l.productoId === id)

    if (existe) {
      // si el producto ya está en la orden, se suma la cantidad
      setLineas(
        lineas.map((l) =>
          l.productoId === id ? { ...l, cantidad: l.cantidad + cant } : l
        )
      )
    } else {
      setLineas([...lineas, { productoId: id, cantidad: cant }])
    }

    setProductoId('')
    setCantidad(1)
  }

  function quitarLinea(id) {
    setLineas(lineas.filter((l) => l.productoId !== id))
  }

  const totalEstimado = lineas.reduce((suma, l) => {
    const prod = buscarProducto(l.productoId)
    return suma + (prod ? Number(prod.precio) * l.cantidad : 0)
  }, 0)

  async function enviar(e) {
    e.preventDefault()
    if (!clienteId || lineas.length === 0 || enviando) return

    setEnviando(true)
    try {
      const orden = await crear('ordenes', {
        clienteId: Number(clienteId),
        items: lineas,
      })
      navigate(`/ordenes/${orden.id}`)
    } catch (e) {
      setAviso({ tipo: 'danger', texto: e.message })
      setEnviando(false)
    }
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Nueva orden</h1>
        <Link className="btn btn-outline-secondary" to="/ordenes">
          Volver a órdenes
        </Link>
      </div>

      {aviso && (
        <div className={`alert alert-${aviso.tipo}`} role="alert">
          {aviso.texto}
        </div>
      )}

      <form className="card card-body" onSubmit={enviar}>
        <label className="form-label" htmlFor="orden-cliente">
          Cliente
        </label>
        <select
          id="orden-cliente"
          className="form-select mb-3"
          value={clienteId}
          onChange={(e) => setClienteId(e.target.value)}
        >
          <option value="">Elige un cliente</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>

        <div className="row g-2 align-items-end mb-3">
          <div className="col-md-7">
            <label className="form-label" htmlFor="orden-producto">
              Producto
            </label>
            <select
              id="orden-producto"
              className="form-select"
              value={productoId}
              onChange={(e) => setProductoId(e.target.value)}
            >
              <option value="">Elige un producto</option>
              {productos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre} · {Number(p.precio).toFixed(2)} · stock {p.stock}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label" htmlFor="orden-cantidad">
              Cantidad
            </label>
            <input
              id="orden-cantidad"
              type="number"
              min="1"
              className="form-control"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <button
              type="button"
              className="btn btn-outline-primary w-100"
              onClick={agregarLinea}
            >
              Agregar a la orden
            </button>
          </div>
        </div>

        {lineas.length === 0 ? (
          <p className="text-muted">Todavía no hay productos en la orden.</p>
        ) : (
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th className="text-end">Precio</th>
                <th className="text-end">Cantidad</th>
                <th className="text-end">Subtotal</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {lineas.map((l) => {
                const prod = buscarProducto(l.productoId)
                const precio = prod ? Number(prod.precio) : 0
                return (
                  <tr key={l.productoId}>
                    <td>{prod?.nombre ?? `Producto #${l.productoId}`}</td>
                    <td className="text-end">{precio.toFixed(2)}</td>
                    <td className="text-end">{l.cantidad}</td>
                    <td className="text-end">{(precio * l.cantidad).toFixed(2)}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => quitarLinea(l.productoId)}
                      >
                        Quitar
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="3" className="text-end">
                  Total estimado
                </th>
                <th className="text-end">{totalEstimado.toFixed(2)}</th>
                <th />
              </tr>
            </tfoot>
          </table>
        )}

        <div className="mt-2">
          <button
            type="submit"
            className="btn btn-success"
            disabled={!clienteId || lineas.length === 0 || enviando}
          >
            {enviando ? 'Creando...' : 'Crear orden'}
          </button>
        </div>
      </form>
    </>
  )
}

export default NuevaOrdenPagina