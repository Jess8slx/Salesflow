import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import RutaProtegida from './components/RutaProtegida'
import LoginPage from './pages/LoginPage'
import PerfilPage from './pages/PerfilPage'
import DashboardPage from './pages/DashboardPage'
import ClientesPage from './pages/ClientesPage'
import OportunidadesPage from './pages/OportunidadesPage'
import CotizacionesPage from './pages/CotizacionesPage'
import SeguimientosPage from './pages/SeguimientosPage'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RutaProtegida><Layout /></RutaProtegida>}>
          <Route index element={<DashboardPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="oportunidades" element={<OportunidadesPage />} />
          <Route path="cotizaciones" element={<CotizacionesPage />} />
          <Route path="seguimientos" element={<SeguimientosPage />} />
          <Route path="perfil" element={<PerfilPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
