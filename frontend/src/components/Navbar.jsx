import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="navbar-icon">📦</span>
          <h1 className="navbar-title">Dashboard</h1>
        </div>
        <div className="navbar-actions">
          <div className="navbar-user">
            <div className="navbar-avatar">{user.username?.[0]?.toUpperCase() || '?'}</div>
            <span className="navbar-username">{user.username || 'User'}</span>
          </div>
          <button onClick={handleLogout} className="btn-logout" id="logout-btn" title="Logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Keluar
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
