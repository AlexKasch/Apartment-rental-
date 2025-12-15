import React, { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { X } from 'lucide-react'
import './Modal.css'

const ContractModal = ({ contract, onClose }) => {
  const { apartments, tenants, addContract, updateContract } = useData()
  const [formData, setFormData] = useState({
    apartmentId: '',
    tenantId: '',
    startDate: '',
    endDate: '',
    monthlyRent: '',
    deposit: '',
    notes: ''
  })

  useEffect(() => {
    if (contract) {
      setFormData({
        apartmentId: contract.apartmentId || '',
        tenantId: contract.tenantId || '',
        startDate: contract.startDate ? contract.startDate.split('T')[0] : '',
        endDate: contract.endDate ? contract.endDate.split('T')[0] : '',
        monthlyRent: contract.monthlyRent || '',
        deposit: contract.deposit || '',
        notes: contract.notes || ''
      })
    }
  }, [contract])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.apartmentId || !formData.tenantId || !formData.startDate || 
        !formData.endDate || !formData.monthlyRent) {
      alert('Будь ласка, заповніть всі обов\'язкові поля')
      return
    }

    if (new Date(formData.startDate) >= new Date(formData.endDate)) {
      alert('Дата початку повинна бути раніше дати закінчення')
      return
    }

    const contractData = {
      ...formData,
      monthlyRent: parseFloat(formData.monthlyRent),
      deposit: formData.deposit ? parseFloat(formData.deposit) : 0
    }

    if (contract) {
      updateContract(contract.id, contractData)
    } else {
      addContract(contractData)
    }

    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{contract ? 'Редагувати договір' : 'Додати договір'}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>Квартира *</label>
              <select
                name="apartmentId"
                value={formData.apartmentId}
                onChange={handleChange}
                required
              >
                <option value="">Оберіть квартиру</option>
                {apartments.map(apt => (
                  <option key={apt.id} value={apt.id}>
                    {apt.address}, {apt.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Орендар *</label>
              <select
                name="tenantId"
                value={formData.tenantId}
                onChange={handleChange}
                required
              >
                <option value="">Оберіть орендаря</option>
                {tenants.map(tenant => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Дата початку *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Дата закінчення *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Орендна плата (₴/міс) *</label>
              <input
                type="number"
                name="monthlyRent"
                value={formData.monthlyRent}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="10000"
              />
            </div>

            <div className="form-group">
              <label>Залог (₴)</label>
              <input
                type="number"
                name="deposit"
                value={formData.deposit}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="20000"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Примітки</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Додаткова інформація про договір..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Скасувати
            </button>
            <button type="submit" className="btn-primary">
              {contract ? 'Зберегти зміни' : 'Додати договір'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContractModal



