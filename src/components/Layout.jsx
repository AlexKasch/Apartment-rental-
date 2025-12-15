import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Building2, Users, FileText } from 'lucide-react'
import './Layout.css'

const Layout = ({ children }) => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Головна' },
    { path: '/apartments', icon: Building2, label: 'Квартири' },
    { path: '/tenants', icon: Users, label: 'Орендарі' },
    { path: '/contracts', icon: FileText, label: 'Договори' }
  ]

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">Оренда Квартир</h1>
          <nav className="nav">
            {navItems.map(item => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout



