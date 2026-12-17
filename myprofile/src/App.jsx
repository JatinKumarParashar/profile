
import './App.css'
import About from './pages/about'
import Contact from './pages/contact'
import Footer from './pages/footer'
import Navbar from './pages/navbar'
import Projects from './pages/projects'

function App() {
  return (
    <div className="min-h-screen bg-light text-black">
      <Navbar />
      <main>
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
