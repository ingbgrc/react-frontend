import { NavLink, Route, Routes } from 'react-router'
import ProductosPagina from './paginas/ProductosPagina.jsx'
import ClientesPanel from './components/ClientesPanel.jsx'
import OrdenesPagina from './paginas/OrdenesPagina.jsx'
import NuevaOrdenPagina from './paginas/NuevaOrdenPagina.jsx'
import OrdenDetallePagina from './paginas/OrdenDetallePagina.jsx'

function App() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand">Compras</span>
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" end>
              Productos
            </NavLink>
            <NavLink className="nav-link" to="/clientes">
              Clientes
            </NavLink>
            <NavLink className="nav-link" to="/ordenes">
              Órdenes
            </NavLink>
          </div>
        </div>
      </nav>

      <div className="container pb-4">
        <Routes>
          <Route path="/" element={<ProductosPagina />} />
          <Route path="/clientes" element={<ClientesPanel />} />
          <Route path="/ordenes" element={<OrdenesPagina />} />
          <Route path="/ordenes/nueva" element={<NuevaOrdenPagina />} />
          <Route path="/ordenes/:id" element={<OrdenDetallePagina />} />
          <Route path="*" element={<p>Página no encontrada.</p>} />
        </Routes>
      </div>
    </>
  )
}

export default App