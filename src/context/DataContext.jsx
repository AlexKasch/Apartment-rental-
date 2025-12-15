import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [apartments, setApartments] = useState(() => {
    const saved = localStorage.getItem('apartments')
    return saved ? JSON.parse(saved) : []
  })

  const [tenants, setTenants] = useState(() => {
    const saved = localStorage.getItem('tenants')
    return saved ? JSON.parse(saved) : []
  })

  const [contracts, setContracts] = useState(() => {
    const saved = localStorage.getItem('contracts')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('apartments', JSON.stringify(apartments))
  }, [apartments])

  useEffect(() => {
    localStorage.setItem('tenants', JSON.stringify(tenants))
  }, [tenants])

  useEffect(() => {
    localStorage.setItem('contracts', JSON.stringify(contracts))
  }, [contracts])

  // Apartments
  const addApartment = (apartment) => {
    const newApartment = {
      ...apartment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setApartments([...apartments, newApartment])
  }

  const updateApartment = (id, updatedApartment) => {
    setApartments(apartments.map(apt => apt.id === id ? { ...updatedApartment, id } : apt))
  }

  const deleteApartment = (id) => {
    setApartments(apartments.filter(apt => apt.id !== id))
    setContracts(contracts.filter(contract => contract.apartmentId !== id))
  }

  // Tenants
  const addTenant = (tenant) => {
    const newTenant = {
      ...tenant,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setTenants([...tenants, newTenant])
  }

  const updateTenant = (id, updatedTenant) => {
    setTenants(tenants.map(t => t.id === id ? { ...updatedTenant, id } : t))
  }

  const deleteTenant = (id) => {
    setTenants(tenants.filter(t => t.id !== id))
    setContracts(contracts.filter(contract => contract.tenantId !== id))
  }

  // Contracts
  const addContract = (contract) => {
    const newContract = {
      ...contract,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setContracts([...contracts, newContract])
  }

  const updateContract = (id, updatedContract) => {
    setContracts(contracts.map(c => c.id === id ? { ...updatedContract, id } : c))
  }

  const deleteContract = (id) => {
    setContracts(contracts.filter(c => c.id !== id))
  }

  const value = {
    apartments,
    tenants,
    contracts,
    addApartment,
    updateApartment,
    deleteApartment,
    addTenant,
    updateTenant,
    deleteTenant,
    addContract,
    updateContract,
    deleteContract
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}



