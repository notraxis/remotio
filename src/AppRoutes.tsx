import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Appointments from './pages/Appointments'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Imprint from './pages/Imprint'
import NotFound from './pages/NotFound'
import Practice from './pages/Practice'
import Privacy from './pages/Privacy'
import Services from './pages/Services'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="praxis" element={<Practice />} />
        <Route path="leistungen" element={<Services />} />
        <Route path="kontakt" element={<Contact />} />
        <Route path="termine" element={<Appointments />} />
        <Route path="impressum" element={<Imprint />} />
        <Route path="datenschutz" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
