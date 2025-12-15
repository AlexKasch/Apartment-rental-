import React, { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { X } from 'lucide-react'
import './Modal.css'

const TenantModal = ({ tenant, onClose }) => {
  const { addTenant, updateTenant } = useData()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    passport: '',
    notes: ''
  })

  useEffect(() => {
    if (tenant) {
      setFormData({
        name: tenant.name || '',
        phone: tenant.phone || '',
        email: tenant.email || '',
        passport: tenant.passport || '',
        notes: tenant.notes || ''
      })
    }
  }, [tenant])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Будь ласка, заповніть всі обов\'язкові поля')
      return
    }

    if (tenant) {
      updateTenant(tenant.id, formData)
    } else {
      addTenant(formData)
    }

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{tenant ? 'Редагувати орендаря' : 'Додати орендаря'}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>ПІБ *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Іваненко Іван Іванович"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Телефон *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+380501234567"
              />
            </div>

            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="ivan@example.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Паспортні дані</label>
            <input
              type="text"
              name="passport"
              value={formData.passport}
              onChange={handleChange}
              placeholder="Серія та номер паспорта"
            />
          </div>

          <div className="form-group">
            <label>Примітки</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Додаткова інформація про орендаря..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Скасувати
            </button>
            <button type="submit" className="btn-primary">
              {tenant ? 'Зберегти зміни' : 'Додати орендаря'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TenantModal



