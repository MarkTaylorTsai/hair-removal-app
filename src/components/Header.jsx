import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/images/Profile.jpg'
import { BRAND } from '../data/site'

const NAV_ITEMS = [
  { to: '/', label: '首頁', end: true },
  { to: '/services', label: '服務價目' },
  { to: '/contact', label: '聯絡預約' },
]

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu after navigating.
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <header className="site-header border-bottom bg-white sticky-top">
      <nav className="navbar navbar-expand-md navbar-light container" aria-label="主要導覽">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <img src={logo} alt="" width="40" height="40" className="brand-logo rounded-circle" />
          <span>
            {BRAND.name}
            <span className="d-block small text-muted brand-sub">{BRAND.englishName}</span>
          </span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-nav"
          aria-expanded={isOpen}
          aria-label={isOpen ? '關閉選單' : '開啟選單'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="main-nav" className={`collapse navbar-collapse${isOpen ? ' show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <li className="nav-item" key={to}>
                <NavLink to={to} end={end} className="nav-link">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
