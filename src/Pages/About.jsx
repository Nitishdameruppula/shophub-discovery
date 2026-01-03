import './About.css'

function About() {
  return (
    <main className="page-container">
      <section className="about-section">
        <div className="section-container">
          <h1>About ShopHub</h1>
          <p className="intro-text">
            Welcome to ShopHub, your ultimate destination for discovering amazing products at unbeatable prices. 
            We believe in making quality shopping accessible to everyone. Our mission is to connect buyers with 
            sellers offering the finest products across multiple categories.
          </p>

          <div className="about-content">
            <div className="about-item">
              <h2>Our Mission</h2>
              <p>
                To provide an exceptional online shopping experience by offering a curated selection of 
                high-quality products, competitive prices, and outstanding customer service.
              </p>
            </div>

            <div className="about-item">
              <h2>Our Vision</h2>
              <p>
                To become the most trusted and preferred online marketplace where millions of customers 
                can find everything they need with confidence and ease.
              </p>
            </div>

            <div className="about-item">
              <h2>Our Values</h2>
              <ul>
                <li><strong>Quality:</strong> We carefully curate products to ensure excellence</li>
                <li><strong>Integrity:</strong> We conduct business with honesty and transparency</li>
                <li><strong>Customer Focus:</strong> Your satisfaction is our top priority</li>
                <li><strong>Innovation:</strong> We continuously improve our platform</li>
                <li><strong>Reliability:</strong> We deliver on our promises</li>
              </ul>
            </div>
          </div>

          <h2 className="features-title">Why Choose ShopHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Quality Products</h3>
              <p>Carefully curated selection of high-quality items from trusted sellers</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Best Prices</h3>
              <p>Competitive pricing with regular discounts and special offers</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Fast Delivery</h3>
              <p>Swift and reliable shipping with real-time tracking</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Customer Support</h3>
              <p>24/7 assistance for all your queries and concerns</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Secure Payment</h3>
              <p>Multiple payment options with advanced security</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">✓</span>
              <h3>Easy Returns</h3>
              <p>Hassle-free return policy within 30 days</p>
            </div>
          </div>

          <div className="stats-section">
            <h2>By The Numbers</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <h3>10M+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat-item">
                <h3>50K+</h3>
                <p>Products Available</p>
              </div>
              <div className="stat-item">
                <h3>195+</h3>
                <p>Countries Served</p>
              </div>
              <div className="stat-item">
                <h3>99.9%</h3>
                <p>Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
