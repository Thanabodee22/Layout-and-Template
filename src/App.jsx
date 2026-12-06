import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About2 from './pages/About2'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import contact from './pages/contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About2 />} />

      <Route path="/services" element={<Services />} />

      <Route path="/gallery" element={<Gallery />} />

      <Route path="/contact" element={<contact />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default App