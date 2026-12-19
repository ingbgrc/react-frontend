import { useState } from 'react'

const VACIO = { nombre: '', precio: '', stock: '' }

function ProductoForm({ inicial, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(inicial ?? VACIO)

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  async function enviar(e) {
    e.preventDefault()
    const ok = await onGuardar({
      nombre: datos.nombre,
      precio: Number(datos.precio),
      stock: Number(datos.stock),
    })
    if (ok && !inicial) setDatos(VACIO) // al crear, deja el formulario vacío
  }

  return (
    <form className="card card-body mb-4" onSubmit={enviar}>
      <h3 className="h5">{inicial ? `Editar producto ${inicial.id}` : 'Nuevo producto'}</h3>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="nombre">
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            className="form-control"
            value={datos.nombre}
            onChange={cambiar}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label" htmlFor="precio">
            Precio
          </label>
          <input
            id="precio"
            name="precio"
            type="number"
            step="0.01"
            className="form-control"
            value={datos.precio}
            onChange={cambiar}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label" htmlFor="stock">
            Stock
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            className="form-control"
            value={datos.stock}
            onChange={cambiar}
          />
        </div>
      </div>
      <div className="mt-3">
        <button type="submit" className="btn btn-primary me-2">
          {inicial ? 'Guardar cambios' : 'Crear'}
        </button>
        {inicial && (
          <button type="button" className="btn btn-secondary" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}

export default ProductoForm