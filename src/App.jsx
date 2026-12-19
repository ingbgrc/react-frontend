import { useEffect, useState } from 'react'
import { listar, crear, actualizar, borrar } from './api.js'
import ProductoTabla from './components/ProductoTabla.jsx'
import ProductoForm from './components/ProductoForm.jsx'
import ClientesPanel from './components/ClientesPanel.jsx'
import Resumen from './components/Resumen.jsx'

function App() {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [editando, setEditando] = useState(null)
  const [aviso, setAviso] = useState(null)

  const [clientes, setClientes] = useState([])

  async function cargarProductos() {
    setCargandoProductos(true)
    try {
      const datos = await listar('productos')
      setProductos(datos)
      setErrorProductos(null)
    } catch (e) {
      setErrorProductos(e.message)
    } finally {
      setCargandoProductos(false)
    }
  }

  useEffect(() => {
    cargarProductos()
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
      await cargarProductos()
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
      await cargarProductos()
    } catch (e) {
      setAviso({
        tipo: 'danger',
        texto: `No se pudo borrar ${producto.nombre}: ${e.message}`,
      })
    }
  }

  const visibles = productos
    .filter((p) => p.nombre?.toLowerCase().includes(busqueda.toLowerCase()))
    .sort((a, b) => a.id - b.id)

  return (
    <div className="container py-4">
      <h1 className="mb-4">Compras</h1>

      <Resumen productos={productos} clientes={clientes} />

      <h2 className="h4">Productos</h2>
      {cargandoProductos && <p>Cargando productos...</p>}
      {errorProductos && (
        <div className="alert alert-danger">No se pudo cargar: {errorProductos}</div>
      )}
      {!cargandoProductos && !errorProductos && (
        <>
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

      <ClientesPanel onCambioClientes={setClientes} />
    </div>
  )
}

export default App