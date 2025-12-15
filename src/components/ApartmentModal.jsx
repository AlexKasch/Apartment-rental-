import React, { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { X } from 'lucide-react'
import './Modal.css'

const ApartmentModal = ({ apartment, onClose }) => {
  const { addApartment, updateApartment } = useData()
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    area: '',
    rooms: '',
    floor: '',
    rentPrice: '',
    description: ''
  })

  useEffect(() => {
    if (apartment) {
      setFormData({
        address: apartment.address || '',
        city: apartment.city || '',
        area: apartment.area || '',
        rooms: apartment.rooms || '',
        floor: apartment.floor || '',
        rentPrice: apartment.rentPrice || '',
        description: apartment.description || ''
      })
    }
  }, [apartment])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.address || !formData.city || !formData.area || !formData.rentPrice) {
      alert('Будь ласка, заповніть всі обов\'язкові поля')
      return
    }

    const apartmentData = {
      ...formData,
      area: parseFloat(formData.area),
      rooms: parseInt(formData.rooms) || 0,
      floor: parseInt(formData.floor) || 0,
      rentPrice: parseFloat(formData.rentPrice)
    }

    if (apartment) {
      updateApartment(apartment.id, apartmentData)
    } else {
      addApartment(apartmentData)
    }

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{apartment ? 'Редагувати квартиру' : 'Додати квартиру'}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Адреса *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="вул. Хрещатик, 1"
            />
          </div>

          <div className="form-group">
            <label>Місто *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              placeholder="Київ"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Площа (м²) *</label>
              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="50"
              />
            </div>

            <div className="form-group">
              <label>Кількість кімнат</label>
              <input
                type="number"
                name="rooms"
                value={formData.rooms}
                onChange={handleChange}
                min="0"
                placeholder="2"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Поверх</label>
              <input
                type="number"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                min="0"
                placeholder="5"
              />
            </div>

            <div className="form-group">
              <label>Ціна оренди (₴/міс) *</label>
              <input
                type="number"
                name="rentPrice"
                value={formData.rentPrice}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="10000"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Опис</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Додаткова інформація про квартиру..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Скасувати
            </button>
            <button type="submit" className="btn-primary">
              {apartment ? 'Зберегти зміни' : 'Додати квартиру'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApartmentModal



