import './LogoBadge.css'

const LogoBadge = () => {
  return (
    <div className="logo-badge">
      <span className="logo-badge-label">X</span>

      <a
        href="https://instagram.com/tu_espacio.online"
        target="_blank"
        rel="noopener noreferrer"
        className="logo-badge-hover-area"
      >
        <div className="logo-badge-logo">
          <img src="/logo-tu-espacio-online.png" alt="Logo Tu Espacio Online" />
        </div>

        <span className="logo-badge-name">Tu Espacio Online</span>
      </a>
    </div>
  )
}

export default LogoBadge