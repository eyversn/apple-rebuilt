import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Store from './pages/Store'
import Mac from './pages/Mac'
import MacBuy from './pages/MacBuy'
import IPad from './pages/IPad'
import IPhone from './pages/IPhone'
import IPhone17Pro from './pages/IPhone17Pro'
import Watch from './pages/Watch'
import AirPods from './pages/AirPods'
import TVHome from './pages/TVHome'
import Entertainment from './pages/Entertainment'
import Accessories from './pages/Accessories'
import Support from './pages/Support'
import Vision from './pages/Vision'
import NotFound from './pages/NotFound'
import './App.css'

/** Vuelve arriba al cambiar de página (como una web normal). */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/mac" element={<Mac />} />
          <Route path="/mac/buy-macbook-neo" element={<MacBuy />} />
          <Route path="/ipad" element={<IPad />} />
          <Route path="/iphone" element={<IPhone />} />
          <Route path="/iphone/iphone-17" element={<IPhone17Pro />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/airpods" element={<AirPods />} />
          <Route path="/tv-home" element={<TVHome />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
