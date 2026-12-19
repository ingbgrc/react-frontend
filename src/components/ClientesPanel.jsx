import { useEffect, useState } from 'react'
import { listar, crear, actualizar, borrar } from '../api.js'
import ClienteTabla from './ClienteTabla.jsx'

const VACIO = { nombre: '', email: '' }

function ClientesPanel({ onCambioClientes }) {
  const [clientes, setClientes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState(null)

  const [datos, setDatos] = useState(VACIO)
  const [editando, setEditando] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [busqueda, setBusqueda] = useState('')

  async function cargarClientes() {
    setCargando(true)
    try {
      const lista = await listar('clientes')
      setClientes(lista)
      setErrorCarga(null)
      onCambioClientes?.(lista)
    } catch (e) {
      setErrorCarga(e.message)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarClientes()
  }, [])

  // Reto: aviso que desaparece a los 3 segundos
  useEffect(() => {
    if (!aviso) return
    const timer = setTimeout(() => setAviso(null), 3000)
    return () => clearTimeout(timer)
  }, [aviso])

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  function empezarEdicion(cliente) {
    setEditando(cliente)
    setDatos({ nombre: cliente.nombre ?? '', email: cliente.email ?? '' })
    setAviso(null)
  }

  function cancelarEdicion() {
    setEditando(null)
    setDatos(VACIO)
  }

  async function guardar(e) {
    e.preventDefault()
    if (!datos.nombre.trim()) return

    try {
      if (editando) {
        await actualizar('clientes', editando.id, datos)
        setAviso({ tipo: 'success', texto: `Cliente ${datos.nombre} actualizado.` })
      } else {
        const nuevo = await crear('clientes', datos)
        setAviso({
          tipo: 'success',
          texto: `Cliente ${nuevo.nombre} creado con id ${nuevo.id}.`,
        })
      }
      cancelarEdicion()
      await cargarClientes()
    } catch (e) {
      setAviso({ tipo: 'danger', texto: e.message })
    }
  }

  async function eliminar(cliente) {
    if (!window.confirm(`¿Borrar ${cliente.nombre}?`)) return
    try {
      await borrar('clientes', cliente.id)
      if (editando?.id === cliente.id) cancelarEdicion()
      setAviso({ tipo: 'success', texto: `Cliente ${cliente.nombre} borrado.` })
      await cargarClientes()
    } catch (e) {
      setAviso({
        tipo: 'danger',
        texto: `No se pudo borrar ${cliente.nombre}: ${e.message}`,
      })
    }
  }

  const visibles = clientes
    .filter((c) => {
      const q = busqueda.toLowerCase()
      return (
        c.nombre?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q)
      )
    })
    .sort((a, b) => a.id - b.id)

  const sinNombre = !datos.nombre.trim()

  return (
    <section className="mt-5">
      <h2 className="h4">Clientes</h2>

      {cargando && <p>Cargando clientes...</p>}
      {errorCarga && (
        <div className="alert alert-danger">No se pudo cargar: {errorCarga}</div>
      )}

      {!cargando && !errorCarga && (
        <>
          {aviso && (
            <div className={`alert alert-${aviso.tipo}`} role="alert">
              {aviso.texto}
            </div>
          )}

          <form className="card card-body mb-4" onSubmit={guardar}>
            <h3 className="h5">
              {editando ? `Editar cliente ${editando.id}` : 'Nuevo cliente'}
            </h3>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="cliente-nombre">
                  Nombre
                </label>
                <input
                  id="cliente-nombre"
                  name="nombre"
                  className="form-control"
                  value={datos.nombre}
                  onChange={cambiar}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="cliente-email">
                  Email
                </label>
                <input
                  id="cliente-email"
                  name="email"
                  type="text"
                  className="form-control"
                  value={datos.email}
                  onChange={cambiar}
                />
              </div>
            </div>
            <div className="mt-3">
              <button
                type="submit"
                className="btn btn-primary me-2"
                disabled={!editando && sinNombre}
              >
                {editando ? 'Guardar cambios' : 'Crear'}
              </button>
              {editando && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cancelarEdicion}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <input
            className="form-control mb-3"
            placeholder="Buscar cliente por nombre o email..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <ClienteTabla
            clientes={visibles}
            onEditar={empezarEdicion}
            onBorrar={eliminar}
          />

          <p className="text-muted small">
            Mostrando {visibles.length} de {clientes.length} clientes
          </p>
        </>
      )}
    </section>
  )
}

export default ClientesPanel