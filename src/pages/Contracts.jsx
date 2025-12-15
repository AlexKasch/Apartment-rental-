import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Calendar, DollarSign } from 'lucide-react'
import ContractModal from '../components/ContractModal'
import './Contracts.css'

const Contracts = () => {
  const { contracts, apartments, tenants, deleteContract } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingContract, setEditingContract] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredContracts = contracts.filter(contract => {
    const apartment = apartments.find(a => a.id === contract.apartmentId)
    const tenant = tenants.find(t => t.id === contract.tenantId)
    const searchLower = searchTerm.toLowerCase()
    return (
      apartment?.address.toLowerCase().includes(searchLower) ||
      tenant?.name.toLowerCase().includes(searchLower)
    )
  })

  const handleAdd = () => {
    setEditingContract(null)
    setIsModalOpen(true)
  }

  const handleEdit = (contract) => {
    setEditingContract(contract)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей договір?')) {
      deleteContract(id)
    }
  }

  const isContractActive = (endDate) => {
    return new Date(endDate) >= new Date()
  }

  return (
    <div className="contracts-page">
      <div className="page-header">
        <h2 className="page-title">Договори оренди</h2>
        <button className="btn-primary" onClick={handleAdd}>
          <Plus size={20} />
          Додати договір
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Пошук за адресою або орендарем..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredContracts.length > 0 ? (
        <div className="contracts-grid">
          {filteredContracts.map(contract => {
            const apartment = apartments.find(a => a.id === contract.apartmentId)
            const tenant = tenants.find(t => t.id === contract.tenantId)
            const isActive = isContractActive(contract.endDate)
            
            return (
              <div key={contract.id} className={`contract-card ${isActive ? 'active' : 'expired'}`}>
                <div className="contract-header">
                  <div className="contract-status">
                    <span className={`status-badge ${isActive ? 'active' : 'expired'}`}>
                      {isActive ? 'Активний' : 'Завершений'}
                    </span>
                  </div>
                  <div className="contract-actions">
                    <button
                      className="btn-icon"
                      onClick={() => handleEdit(contract)}
                      title="Редагувати"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      className="btn-icon btn-danger"
                      onClick={() => handleDelete(contract.id)}
                      title="Видалити"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="contract-body">
                  <div className="contract-section">
                    <h3>Квартира</h3>
                    <p className="contract-value">{apartment?.address || 'Невідома адреса'}</p>
                    {apartment && (
                      <p className="contract-subvalue">{apartment.city}</p>
                    )}
                  </div>

                  <div className="contract-section">
                    <h3>Орендар</h3>
                    <p className="contract-value">{tenant?.name || 'Невідомий орендар'}</p>
                    {tenant && (
                      <p className="contract-subvalue">{tenant.phone}</p>
                    )}
                  </div>

                  <div className="contract-details-grid">
                    <div className="contract-detail">
                      <Calendar size={18} />
                      <div>
                        <span className="detail-label">Початок:</span>
                        <span className="detail-value">
                          {new Date(contract.startDate).toLocaleDateString('uk-UA')}
                        </span>
                      </div>
                    </div>
                    <div className="contract-detail">
                      <Calendar size={18} />
                      <div>
                        <span className="detail-label">Закінчення:</span>
                        <span className="detail-value">
                          {new Date(contract.endDate).toLocaleDateString('uk-UA')}
                        </span>
                      </div>
                    </div>
                    <div className="contract-detail">
                      <DollarSign size={18} />
                      <div>
                        <span className="detail-label">Орендна плата:</span>
                        <span className="detail-value price">
                          {contract.monthlyRent} ₴/міс
                        </span>
                      </div>
                    </div>
                  </div>

                  {contract.deposit && (
                    <div className="contract-section">
                      <span className="detail-label">Залог:</span>
                      <span className="detail-value">{contract.deposit} ₴</span>
                    </div>
                  )}

                  {contract.notes && (
                    <div className="contract-section">
                      <span className="detail-label">Примітки:</span>
                      <p className="contract-notes">{contract.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <p>{searchTerm ? 'Нічого не знайдено' : 'Немає договорів. Додайте перший договір!'}</p>
        </div>
      )}

      {isModalOpen && (
        <ContractModal
          contract={editingContract}
          onClose={() => {
            setIsModalOpen(false)
            setEditingContract(null)
          }}
        />
      )}
    </div>
  )
}

export default Contracts



