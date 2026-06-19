import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import Contact from './pages/Contact'
import Team from './pages/Team'
import Services from './pages/Services'
import Projects from './pages/Projects'
import NotFound from './components/NotFound'
import Reviews from './pages/Reviews'
function App() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/team" element={<Team />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/reviews" element={<Reviews />} />

        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default App