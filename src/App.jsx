import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router-dom'
import './index.css'

import About from './Pages/About'
import Products from './Pages/Products'
import Solutions from './Pages/Solution'
import Contact from './Pages/Contacts'

function Home() {
  return (
    <main className="blank-home">
      <h1>Empowering Smarter Digital Solutions</h1>
      <h2>Innovative Technology Solutions</h2>
      <p>Altai Tech delivers advanced technology solutions, digital infrastructure, and innovative systems designed to help businesses grow efficiently.</p>
      <button>Learn More</button>
    </main>
  )
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App