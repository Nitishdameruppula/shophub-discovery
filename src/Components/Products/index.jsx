import './index.css'

const Products = ({ products, loading, error }) => {
  if (loading) {
    return (
      <div className="products-container">
        <div className="loading">
          <p>Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="products-container">
        <div className="error">
          <p>Error loading products. Please try again.</p>
        </div>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="products-container">
        <div className="no-products">
          <p>No products found. Try adjusting your filters.</p>
        </div>
      </div>
    )
  }

  return (
    <section className="products-container">
      <h2 className="products-title">Featured Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
              <div className="product-badge">{product.category}</div>
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price.toFixed(2)}</span>
                <div className="product-rating">
                  <span className="stars">★</span>
                  <span className="rating-value">
                    {product.rating?.rate || 'N/A'}
                  </span>
                </div>
              </div>
              <button className="add-to-cart-btn" aria-label={`Add ${product.title} to cart`}>
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Products
