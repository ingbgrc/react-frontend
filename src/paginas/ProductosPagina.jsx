import { useEffect, useState } from 'react'
import { listar, crear, actualizar, borrar } from '../api.js'
import ProductoTabla from '../components/ProductoTabla.jsx'
import ProductoForm from '../components/ProductoForm.jsx'
import Resumen from '../components/Resumen.jsx'

function ProductosPagina() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [editando, setEditando] = useState(null)
  const [aviso, setAviso] = useState(null)

  async function cargar() {
    setCargando(true)
    try {
      setProductos(await listar('productos'))
      setError(null)
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  async function guardar(datos) {
    try {
      if (editando) {
        await actualizar('productos', editando.id, datos)
        setAviso({
          tipo: 'success',
          texto: `Producto ${datos.nombre} actualizado.`,
        })
      } else {
        const nuevo = await crear('productos', datos)
        setAviso({
          tipo: 'success',
          texto: `Producto ${nuevo.nombre} creado con id ${nuevo.id}.`,
        })
      }
      setEditando(null)
      await cargar()
      return true
    } catch (e) {
      setAviso({ tipo: 'danger', texto: e.message })
      return false
    }
  }

  async function eliminar(producto) {
    if (!window.confirm(`¿Borrar ${producto.nombre}?`)) return
    try {
      await borrar('productos', producto.id)
      if (editando?.id === producto.id) setEditando(null)
      setAviso({
        tipo: 'success',
        texto: `Producto ${producto.nombre} borrado.`,
      })
      await cargar()
    } catch (e) {
      setAviso({
        tipo: 'danger',
        texto: `No se pudo borrar ${producto.nombre}: ${e.message}`,
      })
    }
  }

  const visibles = productos
    .filter((p) => p.nombre?.toLowerCase().includes(busqueda.toLowerCase()))
    .sort((a, b) => a.id - b.id) // la API no garantiza el orden

  return (
    <>
      {cargando && <p>Cargando...</p>}
      {error && (
        <div className="alert alert-danger">No se pudo cargar: {error}</div>
      )}
      {!cargando && !error && (
        <>
          <Resumen productos={productos} />
          <h2 className="h4">Productos</h2>
          {aviso && (
            <div className={`alert alert-${aviso.tipo}`} role="alert">
              {aviso.texto}
            </div>
          )}
          <ProductoForm
            key={editando ? editando.id : 'nuevo'}
            inicial={editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
          <input
            className="form-control mb-3"
            placeholder="Buscar por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <ProductoTabla
            productos={visibles}
            onEditar={(p) => {
              setAviso(null)
              setEditando(p)
            }}
            onBorrar={eliminar}
          />
          <p className="text-muted small">
            Mostrando {visibles.length} de {productos.length} productos
          </p>
        </>
      )}
    </>
  )
}

export default ProductosPagina