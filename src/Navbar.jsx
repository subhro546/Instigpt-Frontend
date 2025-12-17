import { Link } from 'react-router-dom'
import './style/App.css'

function Navbar() {
  return (
    <header className="nav">
      <div className="brand">
        <div className="brand-mark">IG</div>
        <span>InstiGPT</span>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/professors">Professors</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/internships">Internships</Link>

      </nav>
      <div className="nav-actions">
        <Link to="/login" className="ghost-btn">Log in</Link>
        <button className="primary-btn">Join waitlist</button>
      </div>
    </header>
  )
}

export default Navbar
