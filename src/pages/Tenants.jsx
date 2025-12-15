import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Phone, Mail } from 'lucide-react'
import TenantModal from '../components/TenantModal'
import './Tenants.css'

const Tenants = () => {
  const { tenants, deleteTenant } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTenant, setEditingTenant] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAdd = () => {
    setEditingTenant(null)
    setIsModalOpen(true)
  }

  const handleEdit = (tenant) => {
    setEditingTenant(tenant)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цього орендаря?')) {
      deleteTenant(id)
    }
  }

  return (
    <div className="tenants-page">
      <div className="page-header">
        <h2 className="page-title">Орендарі</h2>
        <button className="btn-primary" onClick={handleAdd}>
          <Plus size={20} />
          Додати орендаря
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Пошук за ім'ям, телефоном або email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredTenants.length > 0 ? (
        <div className="tenants-grid">
          {filteredTenants.map(tenant => (
            <div key={tenant.id} className="tenant-card">
              <div className="tenant-header">
                <div className="tenant-avatar">
                  {tenant.name.charAt(0).toUpperCase()}
                </div>
                <div className="tenant-name">
                  <h3>{tenant.name}</h3>
                </div>
                <div className="tenant-actions">
                  <button
                    className="btn-icon"
                    onClick={() => handleEdit(tenant)}
                    title="Редагувати"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className="btn-icon btn-danger"
                    onClick={() => handleDelete(tenant.id)}
                    title="Видалити"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="tenant-details">
                <div className="detail-item">
                  <Phone size={18} />
                  <span>{tenant.phone}</span>
                </div>
                <div className="detail-item">
                  <Mail size={18} />
                  <span>{tenant.email}</span>
                </div>
                {tenant.passport && (
                  <div className="detail-item">
                    <span className="detail-label">Паспорт:</span>
                    <span className="detail-value">{tenant.passport}</span>
                  </div>
                )}
                {tenant.notes && (
                  <div className="detail-item full-width">
                    <span className="detail-label">Примітки:</span>
                    <span className="detail-value">{tenant.notes}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>{searchTerm ? 'Нічого не знайдено' : 'Немає орендарів. Додайте першого орендаря!'}</p>
        </div>
      )}

      {isModalOpen && (
        <TenantModal
          tenant={editingTenant}
          onClose={() => {
            setIsModalOpen(false)
            setEditingTenant(null)
          }}
        />
      )}
    </div>
  )
}

export default Tenants



