function ClienteTabla({ clientes, onEditar = () => {}, onBorrar = () => {} }) {
  if (clientes.length === 0) {
    return <p className="text-muted">No hay clientes.</p>
  }

  return (
    <table className="table table-striped table-hover">
      <thead className="table-dark">
        <tr>
          <th>Id</th>
          <th>Nombre</th>
          <th>Email</th>
          <th className="text-end">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.nombre}</td>
            <td>{c.email}</td>
            <td className="text-end">
              <button
                type="button"
                className="btn btn-sm btn-outline-primary me-2"
                onClick={() => onEditar(c)}
              >
                Editar
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => onBorrar(c)}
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

export default ClienteTabla