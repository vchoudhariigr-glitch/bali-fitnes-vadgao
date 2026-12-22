import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Membership from './pages/Membership.jsx'
import Programs from './pages/Programs.jsx'
import Trainers from './pages/Trainers.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
function ScrollTop() { const { pathname } = useLocation(); useEffect(() => window.scrollTo(0, 0), [pathname]); return null }
export default function App() {
  return (<>
    <ScrollTop /><Navbar />
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/membership" element={<Membership />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/trainers" element={<Trainers />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Routes></main>
    <Footer />
  </>)
}
