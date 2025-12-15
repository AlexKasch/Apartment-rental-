// Утиліта для перегляду даних в консолі браузера
// Використання: імпортуйте цей файл та викличте функції в консолі браузера

export const viewAllData = () => {
  
  const apartments = JSON.parse(localStorage.getItem('apartments') || '[]')
  const tenants = JSON.parse(localStorage.getItem('tenants') || '[]')
  const contracts = JSON.parse(localStorage.getItem('contracts') || '[]')
  
  console.log(' КВАРТИРИ:', apartments)
  console.log(' ОРЕНДАРІ:', tenants)
  console.log(' ДОГОВОРИ:', contracts)
  
  return { apartments, tenants, contracts }
}

export const viewApartments = () => {
  const apartments = JSON.parse(localStorage.getItem('apartments') || '[]')
  console.table(apartments)
  return apartments
}

export const viewTenants = () => {
  const tenants = JSON.parse(localStorage.getItem('tenants') || '[]')
  console.table(tenants)
  return tenants
}

export const viewContracts = () => {
  const contracts = JSON.parse(localStorage.getItem('contracts') || '[]')
  console.table(contracts)
  return contracts
}

export const exportDataToJSON = () => {
  const data = {
    apartments: JSON.parse(localStorage.getItem('apartments') || '[]'),
    tenants: JSON.parse(localStorage.getItem('tenants') || '[]'),
    contracts: JSON.parse(localStorage.getItem('contracts') || '[]'),
    exportedAt: new Date().toISOString()
  }
  
  const jsonString = JSON.stringify(data, null, 2)
  console.log('📋 JSON дані для копіювання:')
  console.log(jsonString)
  
  // Створюємо файл для завантаження
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `orenda-data-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  return data
}



