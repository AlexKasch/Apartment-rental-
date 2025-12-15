import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Apartments from './pages/Apartments'
import Tenants from './pages/Tenants'
import Contracts from './pages/Contracts'

function App() {
  return (
    <DataProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/apartments" element={<Apartments />} />
            <Route path="/tenants" element={<Tenants />} />
            <Route path="/contracts" element={<Contracts />} />
          </Routes>
        </Layout>
      </Router>
    </DataProvider>
  )
}

export default App



