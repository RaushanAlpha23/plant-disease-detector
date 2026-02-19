import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Upload, BarChart3, Leaf } from 'lucide-react'

function Navbar() {
  const location = useLocation()
  
  const navStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '1rem 2rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  }
  
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
  
  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    color: 'var(--text)',
    fontSize: '1.5rem',
    fontWeight: '700'
  }
  
  const linksStyle = {
    display: 'flex',
    gap: '1rem'
  }
  
  const linkStyle = (path) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    textDecoration: 'none',
    color: location.pathname === path ? 'var(--primary)' : 'var(--text-light)',
    fontWeight: '500',
    borderRadius: '0.5rem',
    background: location.pathname === path ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
    transition: 'all 0.3s'
  })
  
  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>
          <Leaf color="#10b981" />
          <span>LeafGuard AI</span>
        </Link>
        
        <div style={linksStyle}>
          <Link to="/" style={linkStyle('/')}>
            <Home size={20} />
            <span>Home</span>
          </Link>
          <Link to="/detector" style={linkStyle('/detector')}>
            <Upload size={20} />
            <span>Detector</span>
          </Link>
          <Link to="/dashboard" style={linkStyle('/dashboard')}>
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
