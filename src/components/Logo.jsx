export default function Logo({ footer = false }) {
  return (
    <a href="#hero" className={`nav-logo ${footer ? 'footer-logo' : ''}`}>
      <span>
        <span className="nav-logo-text">PearlClinic</span>
        <span className="nav-logo-sub">Dental Care</span>
      </span>
    </a>
  )
}
