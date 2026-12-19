function Tarjeta({ titulo, valor, color }) {
  return (
    <div className="col-6 col-md-3">
      <div className={`card text-bg-${color} h-100`}>
        <div className="card-body">
          <div className="small">{titulo}</div>
          <div className="fs-3 fw-bold">{valor}</div>
        </div>
      </div>
    </div>
  )
}

function Resumen({ productos = [], clientes = [] }) {
  const listaProductos = Array.isArray(productos) ? productos : []
  const listaClientes = Array.isArray(clientes) ? clientes : []

  const unidades = listaProductos.reduce(
    (suma, p) => suma + (Number(p.stock) || 0),
    0
  )
  const stockBajo = listaProductos.filter(
    (p) => (Number(p.stock) || 0) < 10
  ).length

  return (
    <div className="row g-3 mb-4">
      <Tarjeta titulo="Productos" valor={listaProductos.length} color="primary" />
      <Tarjeta titulo="Unidades en stock" valor={unidades} color="success" />
      <Tarjeta
        titulo="Stock bajo"
        valor={stockBajo}
        color={stockBajo > 0 ? 'warning' : 'secondary'}
      />
      <Tarjeta titulo="Clientes" valor={listaClientes.length} color="info" />
    </div>
  )
}

export default Resumen