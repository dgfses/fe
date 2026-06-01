import { useState } from 'react'
import api from '../lib/api'

function AddItemForm({ onItemAdded }) {
  const [nama, setNama] = useState('')
  const [deskripsi, setDeskripsi] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!nama.trim()) {
      setError('Nama item wajib diisi.')
      return
    }

    setLoading(true)
    try {
      const res = await api.post('/api/items', { nama: nama.trim(), deskripsi: deskripsi.trim() })
      setSuccess(res.data.message || 'Item berhasil ditambahkan!')
      setNama('')
      setDeskripsi('')
      if (onItemAdded) onItemAdded()
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menambahkan item.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card add-item-card">
      <h2 className="section-title">
        <span className="section-icon">✏️</span>
        Tambah Item Baru
      </h2>
      <form onSubmit={handleSubmit} className="add-item-form" id="add-item-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="item-nama">Nama Item</label>
            <input
              id="item-nama"
              type="text"
              placeholder="Masukkan nama item..."
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="item-deskripsi">Deskripsi</label>
            <input
              id="item-deskripsi"
              type="text"
              placeholder="Deskripsi singkat (opsional)..."
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} id="submit-item-btn">
            {loading ? (
              <span className="btn-loading">
                <span className="spinner"></span> Menyimpan...
              </span>
            ) : (
              '+ Tambah Item'
            )}
          </button>
        </div>
      </form>
      {error && <div className="toast toast-error">{error}</div>}
      {success && <div className="toast toast-success">{success}</div>}
    </div>
  )
}

export default AddItemForm
