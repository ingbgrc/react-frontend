function EstadoOrden({ estado }) {
  const color = estado === 'CANCELADA' ? 'secondary' : 'success'
  return <span className={`badge text-bg-${color}`}>{estado}</span>
}

export default EstadoOrden