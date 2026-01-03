import { useState } from 'react'
import './FAQ.css'

function FAQ() {
  const [expandedId, setExpandedId] = useState(null)

  const faqItems = [
    {
      id: 1,
      question: 'How do I search for products?',
      answer: 'Use the search bar at the top of our shop page to find products by name, description, or category. You can also filter by price range and product category using the sidebar filters for more specific results.'
    },
    {
      id: 2,
      question: 'Can I filter products by price?',
      answer: 'Yes! Use the price range filter in the left sidebar to set your minimum and maximum budget. The products will update automatically as you adjust the prices. You can also use the price slider for quick adjustments.'
    },
    {
      id: 3,
      question: 'How do I contact customer support?',
      answer: 'You can reach us via email, phone, or by using the contact form on our Contact Us page. Our support team is available 24/7 to assist you with any questions or concerns.'
    },
    {
      id: 4,
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), debit cards, digital wallets (PayPal, Apple Pay, Google Pay), and bank transfers. All transactions are secured with the latest SSL encryption technology.'
    },
    {
      id: 5,
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy on all products. Items must be in original condition with original packaging and all accessories. Contact our support team for a return authorization number before shipping items back.'
    },
    {
      id: 6,
      question: 'How long does delivery take?',
      answer: 'Standard delivery typically takes 5-7 business days. Express delivery options are available at checkout for faster shipping within 2-3 business days. Delivery times may vary based on your location.'
    },
    {
      id: 7,
      question: 'Can I track my order?',
      answer: 'Yes! Once your order is shipped, you\'ll receive a tracking number via email. You can use this number to track your package in real-time on our website or the carrier\'s site.'
    },
    {
      id: 8,
      question: 'Is my personal information secure?',
      answer: 'Absolutely. We use industry-standard encryption (SSL/TLS) to protect all personal and payment information. We never share your data with third parties without your consent.'
    },
    {
      id: 9,
      question: 'Do you offer international shipping?',
      answer: 'Yes! We ship to over 195 countries worldwide. International shipping costs and delivery times vary by destination. Customs duties and taxes may apply based on your country.'
    },
    {
      id: 10,
      question: 'How do I reset my password?',
      answer: 'Click on the "Forgot Password" link on the login page. Enter your email address, and we\'ll send you a password reset link. Follow the link to create a new password.'
    },
    {
      id: 11,
      question: 'Can I change or cancel my order?',
      answer: 'Orders can be modified or cancelled within 2 hours of placement, before processing. After that, you may need to return the items once received. Contact support immediately if you need to make changes.'
    },
    {
      id: 12,
      question: 'Do you have a mobile app?',
      answer: 'Our website is fully responsive and works great on mobile devices. We\'re currently developing dedicated iOS and Android apps, which will be available soon!'
    }
  ]

  const toggleExpanded = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <main className="page-container">
      <section className="faq-section">
        <div className="section-container">
          <h1>Frequently Asked Questions</h1>
          <p className="intro-text">
            Find answers to common questions about ShopHub. Can't find what you're looking for? 
            <a href="/contact"> Contact us directly</a>
          </p>

          <div className="faq-categories">
            <button className="category-btn active">All</button>
            <button className="category-btn">Shopping</button>
            <button className="category-btn">Delivery</button>
            <button className="category-btn">Account</button>
            <button className="category-btn">Payment</button>
          </div>

          <div className="faq-list">
            {faqItems.map((item) => (
              <div key={item.id} className={`faq-item ${expandedId === item.id ? 'expanded' : ''}`}>
                <button
                  className="faq-question"
                  onClick={() => toggleExpanded(item.id)}
                >
                  <span className="question-text">{item.question}</span>
                  <span className="toggle-icon">+</span>
                </button>
                {expandedId === item.id && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="help-section">
            <h2>Still Need Help?</h2>
            <p>Our customer support team is always ready to assist you!</p>
            <div className="help-buttons">
              <a href="/contact" className="btn btn-primary">Contact Support</a>
              <a href="/shop" className="btn btn-secondary">Back to Shop</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default FAQ
