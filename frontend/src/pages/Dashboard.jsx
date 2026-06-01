import { useState, useEffect, useCallback } from 'react'
import Navbar from '../components/Navbar'
import AddItemForm from '../components/AddItemForm'
import ItemList from '../components/ItemList'
import AboutSection from '../components/AboutSection'
import api from '../lib/api'

function Dashboard() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/api/items')
      setItems(res.data.data || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-main">
        {/* Stats Bar */}
        <div className="stats-bar">
          <div className="stat-card glass-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <span className="stat-value">{items.length}</span>
              <span className="stat-label">Total Item</span>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <span className="stat-value">{JSON.parse(localStorage.getItem('user') || '{}').username || '-'}</span>
              <span className="stat-label">Logged in as</span>
            </div>
          </div>
          <div className="stat-card glass-card">
            <div className="stat-icon">🔒</div>
            <div className="stat-info">
              <span className="stat-value">JWT</span>
              <span className="stat-label">Auth Method</span>
            </div>
          </div>
        </div>

        {/* Add Item */}
        <AddItemForm onItemAdded={fetchItems} />

        {/* Error */}
        {error && <div className="toast toast-error">{error}</div>}

        {/* Item List */}
        <div className="glass-card items-section">
          <h2 className="section-title">
            <span className="section-icon">📋</span>
            Daftar Item
            {!loading && <span className="item-count-badge">{items.length} item</span>}
          </h2>
          <ItemList items={items} loading={loading} />
        </div>

        {/* About Section */}
        <AboutSection />
      </main>
    </div>
  )
}

export default Dashboard
