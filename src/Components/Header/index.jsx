import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { SearchContext } from '../../Context/SearchContext.jsx'
import './index.css'

const Header = () => {
  const { searchQuery, setSearchQuery } = useContext(SearchContext)

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-brand">
          <h1 className="brand-title">🛍️ ShopHub</h1>
          <p className="brand-tagline">Discover Amazing Products</p>
        </div>
        <nav className="header-nav">
          <Link to="/shop" className="nav-link">
            Shop
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
          <Link to="/faq" className="nav-link">
            FAQ
          </Link>
        </nav>
      </div>
      
      <div className="header-bottom">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>
    </header>
  )
}

export default Header
