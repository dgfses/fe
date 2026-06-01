import { useState } from 'react'

function AboutSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="glass-card about-section">
      <button
        className="about-toggle"
        onClick={() => setIsOpen(!isOpen)}
        id="about-toggle-btn"
      >
        <span className="section-title" style={{ margin: 0 }}>
          <span className="section-icon">📖</span>
          Tentang Sistem Ini
        </span>
        <span className={`about-chevron ${isOpen ? 'open' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="about-content">
          {/* Architecture */}
          <div className="about-block">
            <h3>🏗️ Arsitektur Sistem</h3>
            <p>
              Aplikasi ini menggunakan arsitektur <strong>client-server</strong> dengan pemisahan
              yang jelas antara <strong>Frontend</strong> dan <strong>Backend API</strong>.
            </p>
            <div className="arch-diagram">
              <div className="arch-box arch-frontend">
                <div className="arch-label">Frontend</div>
                <div className="arch-tech">React + Vite SPA</div>
                <div className="arch-host">Hosted on Vercel</div>
              </div>
              <div className="arch-arrow">
                <div className="arch-arrow-line"></div>
                <div className="arch-arrow-label">HTTP REST API</div>
                <div className="arch-arrow-sublabel">JSON + JWT Token</div>
              </div>
              <div className="arch-box arch-backend">
                <div className="arch-label">Backend API</div>
                <div className="arch-tech">Node.js + Express</div>
                <div className="arch-host">Vercel Serverless</div>
              </div>
              <div className="arch-arrow">
                <div className="arch-arrow-line"></div>
                <div className="arch-arrow-label">Query / Insert</div>
              </div>
              <div className="arch-box arch-db">
                <div className="arch-label">Database</div>
                <div className="arch-tech">SQLite</div>
                <div className="arch-host">better-sqlite3</div>
              </div>
            </div>
          </div>

          {/* JWT Auth Flow */}
          <div className="about-block">
            <h3>🔐 Alur Autentikasi JWT</h3>
            <div className="flow-steps">
              <div className="flow-step">
                <div className="flow-num">1</div>
                <div className="flow-text">
                  <strong>Login</strong> — Pengguna mengirimkan <code>username</code> dan <code>password</code> ke endpoint <code>POST /auth/login</code>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-num">2</div>
                <div className="flow-text">
                  <strong>Validasi</strong> — Backend memverifikasi kredensial, mencocokkan password hash menggunakan <code>bcryptjs</code>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-num">3</div>
                <div className="flow-text">
                  <strong>Token</strong> — Jika valid, backend membuat JWT token (berlaku 1 jam) dan mengirimkannya ke frontend
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-num">4</div>
                <div className="flow-text">
                  <strong>Simpan</strong> — Frontend menyimpan token di <code>localStorage</code> browser
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-num">5</div>
                <div className="flow-text">
                  <strong>Akses API</strong> — Setiap request ke API menyertakan header <code>Authorization: Bearer &lt;token&gt;</code>
                </div>
              </div>
              <div className="flow-step">
                <div className="flow-num">6</div>
                <div className="flow-text">
                  <strong>Middleware</strong> — Backend memvalidasi token sebelum memberikan akses ke data
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="about-block">
            <h3>⚡ Teknologi yang Digunakan</h3>
            <div className="tech-grid">
              <div className="tech-card">
                <div className="tech-category">Frontend</div>
                <div className="tech-items">
                  <span className="tech-badge">React 19</span>
                  <span className="tech-badge">Vite</span>
                  <span className="tech-badge">React Router</span>
                  <span className="tech-badge">Axios</span>
                </div>
              </div>
              <div className="tech-card">
                <div className="tech-category">Backend</div>
                <div className="tech-items">
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">Express.js v5</span>
                  <span className="tech-badge">SQLite</span>
                  <span className="tech-badge">JWT</span>
                  <span className="tech-badge">bcryptjs</span>
                </div>
              </div>
              <div className="tech-card">
                <div className="tech-category">Deployment</div>
                <div className="tech-items">
                  <span className="tech-badge">Vercel</span>
                  <span className="tech-badge">Serverless Functions</span>
                  <span className="tech-badge">SPA Hosting</span>
                </div>
              </div>
            </div>
          </div>

          {/* API Endpoints */}
          <div className="about-block">
            <h3>📡 API Endpoints</h3>
            <div className="api-table-wrapper">
              <table className="api-table">
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Endpoint</th>
                    <th>Deskripsi</th>
                    <th>Auth</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="method-badge method-post">POST</span></td>
                    <td><code>/auth/register</code></td>
                    <td>Registrasi pengguna baru</td>
                    <td>❌</td>
                  </tr>
                  <tr>
                    <td><span className="method-badge method-post">POST</span></td>
                    <td><code>/auth/login</code></td>
                    <td>Login & mendapatkan JWT token</td>
                    <td>❌</td>
                  </tr>
                  <tr>
                    <td><span className="method-badge method-get">GET</span></td>
                    <td><code>/api/items</code></td>
                    <td>Mengambil seluruh daftar item</td>
                    <td>✅ Bearer Token</td>
                  </tr>
                  <tr>
                    <td><span className="method-badge method-post">POST</span></td>
                    <td><code>/api/items</code></td>
                    <td>Menambah item baru ke database</td>
                    <td>✅ Bearer Token</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Security */}
          <div className="about-block">
            <h3>🛡️ Keamanan</h3>
            <div className="security-list">
              <div className="security-item">
                <span className="security-check">✓</span>
                <div>
                  <strong>Password Hashing</strong>
                  <p>Password di-hash menggunakan <code>bcryptjs</code> dengan 10 salt rounds sebelum disimpan ke database. Password asli tidak pernah disimpan.</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-check">✓</span>
                <div>
                  <strong>JWT Token Expiry</strong>
                  <p>Token memiliki masa berlaku 1 jam. Setelah expired, pengguna harus login ulang untuk mendapatkan token baru.</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-check">✓</span>
                <div>
                  <strong>Protected Routes</strong>
                  <p>Halaman dashboard dilindungi oleh route guard. Pengguna tanpa token otomatis diarahkan ke halaman login.</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-check">✓</span>
                <div>
                  <strong>Authorization Header</strong>
                  <p>Setiap request ke API wajib menyertakan header <code>Authorization: Bearer &lt;token&gt;</code>. Request tanpa token ditolak dengan status 401.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AboutSection
