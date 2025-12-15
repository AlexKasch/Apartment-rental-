import React, { useState } from 'react'
import { useData } from '../context/DataContext'
import { Building2, Users, FileText, DollarSign, Download, Eye } from 'lucide-react'
import { viewAllData, exportDataToJSON } from '../utils/viewData'
import './Dashboard.css'

const Dashboard = () => {
  const { apartments, tenants, contracts } = useData()
  const [showDataView, setShowDataView] = useState(false)

  const activeContracts = contracts.filter(contract => {
    const endDate = new Date(contract.endDate)
    return endDate >= new Date()
  })

  const totalMonthlyIncome = activeContracts.reduce((sum, contract) => {
    return sum + (parseFloat(contract.monthlyRent) || 0)
  }, 0)

  const stats = [
    {
      label: 'Всього квартир',
      value: apartments.length,
      icon: Building2,
      color: '#667eea'
    },
    {
      label: 'Орендарів',
      value: tenants.length,
      icon: Users,
      color: '#764ba2'
    },
    {
      label: 'Активних договорів',
      value: activeContracts.length,
      icon: FileText,
      color: '#f093fb'
    },
    {
      label: 'Місячний дохід',
      value: `${totalMonthlyIncome.toLocaleString('uk-UA')} ₴`,
      icon: DollarSign,
      color: '#4facfe'
    }
  ]

  const recentContracts = contracts
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const handleViewData = () => {
    viewAllData()
    setShowDataView(true)
    setTimeout(() => setShowDataView(false), 3000)
  }

  const handleExportData = () => {
    exportDataToJSON()
    alert('Дані експортовано! Перевірте завантаження файлу.')
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="page-title">Панель управління</h2>
        <div className="dashboard-actions">
          <button className="btn-secondary" onClick={handleViewData} title="Подивитися дані в консолі">
            <Eye size={18} />
            Переглянути дані
          </button>
          <button className="btn-secondary" onClick={handleExportData} title="Експортувати дані в JSON файл">
            <Download size={18} />
            Експортувати дані
          </button>
        </div>
      </div>
      
      {showDataView && (
        <div className="data-view-notification">
          ✅ Дані виведено в консоль браузера! Натисніть F12 → Console
        </div>
      )}
      
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                <Icon size={32} />
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="dashboard-section">
        <h3>Останні договори</h3>
        {recentContracts.length > 0 ? (
          <div className="contracts-list">
            {recentContracts.map(contract => {
              const apartment = apartments.find(a => a.id === contract.apartmentId)
              const tenant = tenants.find(t => t.id === contract.tenantId)
              return (
                <div key={contract.id} className="contract-card">
                  <div className="contract-info">
                    <div className="contract-main">
                      <strong>{apartment?.address || 'Невідома адреса'}</strong>
                      <span>{tenant?.name || 'Невідомий орендар'}</span>
                    </div>
                    <div className="contract-details">
                      <span>{contract.monthlyRent} ₴/міс</span>
                      <span>{new Date(contract.startDate).toLocaleDateString('uk-UA')} - {new Date(contract.endDate).toLocaleDateString('uk-UA')}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="empty-state">Немає договорів</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard



