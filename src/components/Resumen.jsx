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

function Resumen({ productos, clientes }) {
  const unidades = productos.reduce((suma, p) => suma + p.stock, 0)
  const stockBajo = productos.filter((p) => p.stock < 10).length

  return (
    <div className="row g-3 mb-4">
      <Tarjeta titulo="Productos" valor={productos.length} color="primary" />
      <Tarjeta titulo="Unidades en stock" valor={unidades} color="success" />
      <Tarjeta
        titulo="Stock bajo"
        valor={stockBajo}
        color={stockBajo > 0 ? 'warning' : 'secondary'}
      />
      <Tarjeta titulo="Clientes" valor={clientes.length} color="info" />
    </div>
  )
}

export default Resumen