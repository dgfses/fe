function ItemList({ items, loading }) {
  if (loading) {
    return (
      <div className="item-list">
        {[1, 2, 3].map((i) => (
          <div key={i} className="item-card skeleton">
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line skeleton-text"></div>
            <div className="skeleton-line skeleton-meta"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>Belum ada item</h3>
        <p>Tambahkan item pertama menggunakan form di atas!</p>
      </div>
    )
  }

  return (
    <div className="item-list">
      {items.map((item, index) => (
        <div key={item.id} className="item-card" style={{ animationDelay: `${index * 0.05}s` }}>
          <div className="item-card-header">
            <span className="item-badge">#{item.id}</span>
            <span className="item-date">
              {new Date(item.created_at).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
          <h3 className="item-name">{item.nama}</h3>
          <p className="item-desc">{item.deskripsi || '—'}</p>
        </div>
      ))}
    </div>
  )
}

export default ItemList
