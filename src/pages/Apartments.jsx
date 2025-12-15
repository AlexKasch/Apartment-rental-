import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import ApartmentModal from '../components/ApartmentModal'
import './Apartments.css'

const Apartments = () => {
  const { apartments, deleteApartment } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingApartment, setEditingApartment] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredApartments = apartments.filter(apt =>
    apt.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAdd = () => {
    setEditingApartment(null)
    setIsModalOpen(true)
  }

  const handleEdit = (apartment) => {
    setEditingApartment(apartment)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цю квартиру?')) {
      deleteApartment(id)
    }
  }

  return (
    <div className="apartments-page">
      <div className="page-header">
        <h2 className="page-title">Квартири</h2>
        <button className="btn-primary" onClick={handleAdd}>
          <Plus size={20} />
          Додати квартиру
        </button>
      </div>

      <div className="search-bar">
        <Search size={20} />
        <input
          type="text"
          placeholder="Пошук за адресою або містом..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredApartments.length > 0 ? (
        <div className="apartments-grid">
          {filteredApartments.map(apartment => (
            <div key={apartment.id} className="apartment-card">
              <div className="apartment-header">
                <h3>{apartment.address}</h3>
                <div className="apartment-actions">
                  <button
                    className="btn-icon"
                    onClick={() => handleEdit(apartment)}
                    title="Редагувати"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className="btn-icon btn-danger"
                    onClick={() => handleDelete(apartment.id)}
                    title="Видалити"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="apartment-details">
                <div className="detail-item">
                  <span className="detail-label">Місто:</span>
                  <span className="detail-value">{apartment.city}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Площа:</span>
                  <span className="detail-value">{apartment.area} м²</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Кімнат:</span>
                  <span className="detail-value">{apartment.rooms}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Поверх:</span>
                  <span className="detail-value">{apartment.floor}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Ціна оренди:</span>
                  <span className="detail-value price">{apartment.rentPrice} ₴/міс</span>
                </div>
                {apartment.description && (
                  <div className="detail-item full-width">
                    <span className="detail-label">Опис:</span>
                    <span className="detail-value">{apartment.description}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>{searchTerm ? 'Нічого не знайдено' : 'Немає квартир. Додайте першу квартиру!'}</p>
        </div>
      )}

      {isModalOpen && (
        <ApartmentModal
          apartment={editingApartment}
          onClose={() => {
            setIsModalOpen(false)
            setEditingApartment(null)
          }}
        />
      )}
    </div>
  )
}

export default Apartments



