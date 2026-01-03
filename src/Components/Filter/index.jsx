import './index.css'

const Filter = ({ selectedCategory, onCategoryChange, priceRange, onPriceChange }) => {
  const categories = ['All', 'Electronics', 'Jewelery', 'Men\'s Clothing', 'Women\'s Clothing']

  return (
    <aside className="filter-sidebar">
      <h2>Filters</h2>

      <div className="filter-section">
        <h3>Category</h3>
        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-button ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
              aria-pressed={selectedCategory === category}
              aria-label={`Filter by ${category}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Price Range</h3>
        <div className="price-inputs">
          <input
            type="number"
            className="price-input"
            placeholder="Min"
            min="0"
            value={priceRange.min}
            onChange={(e) => onPriceChange('min', e.target.value)}
            aria-label="Minimum price"
          />
          <span>-</span>
          <input
            type="number"
            className="price-input"
            placeholder="Max"
            min="0"
            value={priceRange.max}
            onChange={(e) => onPriceChange('max', e.target.value)}
            aria-label="Maximum price"
          />
        </div>
        <input
          type="range"
          className="price-slider"
          min="0"
          max="1000"
          value={priceRange.max}
          onChange={(e) => onPriceChange('max', e.target.value)}
          aria-label="Price range slider"
        />
        <div className="price-display">
          ${priceRange.min} - ${priceRange.max}
        </div>
      </div>

      <button className="filter-reset-btn" onClick={() => {
        onCategoryChange('All')
        onPriceChange('min', '0')
        onPriceChange('max', '1000')
      }}>
        Reset Filters
      </button>
    </aside>
  )
}

export default Filter
