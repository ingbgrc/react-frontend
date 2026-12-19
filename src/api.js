const API = 'http://localhost:8080'

// Convierte la respuesta de error de compras-api en un texto para mostrar.
function mensajeDeError(status, datos) {
  if (datos && datos.error) return datos.error // 404 y 409 (ErrorMapper)
  if (datos && datos.violations) {
    // 400: validaciones. field llega como "crear.p.nombre": nos quedamos con "nombre"
    return datos.violations
      .map((v) => `${v.field.split('.').pop()}: ${v.message}`)
      .join(' · ')
  }
  return `Error ${status}`
}

async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${API}${ruta}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  })

  if (respuesta.status === 204) return null // DELETE: sin contenido

  const datos = await respuesta.json().catch(() => null)
  if (!respuesta.ok) {
    throw new Error(mensajeDeError(respuesta.status, datos))
  }
  return datos
}

export function listar(recurso) {
  return pedir(`/${recurso}`)
}

export function crear(recurso, datos) {
  return pedir(`/${recurso}`, {
    method: 'POST',
    body: JSON.stringify(datos),
  })
}

export function actualizar(recurso, id, datos) {
  return pedir(`/${recurso}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(datos),
  })
}

export function borrar(recurso, id) {
  return pedir(`/${recurso}/${id}`, {
    method: 'DELETE',
  })
}

export function obtener(recurso, id) {
  return pedir(`/${recurso}/${id}`)
}

export function cancelarOrden(id) {
  return pedir(`/ordenes/${id}/cancelar`, {
    method: 'PATCH',
  })
}