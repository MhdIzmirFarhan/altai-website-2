import '../styles/Navbar.css'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img
          src="https://placehold.co/120x50"
          alt="Company Logo"
        />
      </div>

      <ul className="navbar-links">
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/solutions">Solutions</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar