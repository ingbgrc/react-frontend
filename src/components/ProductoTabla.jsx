function ProductoTabla({ productos, onEditar = () => {}, onBorrar = () => {} }) {
  if (productos.length === 0) {
    return <p className="text-muted">No hay productos.</p>
  }

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Id</th>
          <th>Nombre</th>
          <th className="text-end">Precio</th>
          <th className="text-end">Stock</th>
          <th className="text-end">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((p) => (
          <tr key={p.id} className={p.stock === 0 ? 'table-danger' : ''}>
            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td className="text-end">{Number(p.precio).toFixed(2)}</td>
            <td className="text-end">
              {p.stock}{' '}
              {p.stock < 10 ? (
                <span className="badge text-bg-warning">Stock bajo</span>
              ) : null}
            </td>
            <td className="text-end">
              <button
                type="button"
                className="btn btn-sm btn-outline-primary me-2"
                onClick={() => onEditar(p)}
              >
                Editar
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => onBorrar(p)}
              >
                Borrar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ProductoTabla