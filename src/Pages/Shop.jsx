import { useContext, useState, useEffect } from 'react'
import { SearchContext } from '../Context/SearchContext.jsx'
import Filter from '../Components/Filter/index.jsx'
import Products from '../Components/Products/index.jsx'
import './Shop.css'

function Shop() {
  const { searchQuery } = useContext(SearchContext)
  const [allProducts, setAllProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState({ min: '0', max: '1000' })

  // Fetch products from mock API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://fakestoreapi.com/products')
        if (!response.ok) throw new Error('Failed to fetch products')
        const data = await response.json()
        setAllProducts(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filter products based on search, category, and price
  useEffect(() => {
    let filtered = allProducts

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    // Filter by price range
    const minPrice = parseFloat(priceRange.min) || 0
    const maxPrice = parseFloat(priceRange.max) || 1000
    filtered = filtered.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    )

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }, [allProducts, selectedCategory, priceRange, searchQuery])

  const handlePriceChange = (type, value) => {
    setPriceRange((prev) => ({
      ...prev,
      [type]: value
    }))
  }

  return (
    <main className="shop-layout">
      <Filter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        priceRange={priceRange}
        onPriceChange={handlePriceChange}
      />
      <Products products={filteredProducts} loading={loading} error={error} />
    </main>
  )
}

export default Shop
