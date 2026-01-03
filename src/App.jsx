import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import { SearchProvider } from './Context/SearchContext.jsx'
import Header from './Components/Header/index.jsx'
import Footer from './Components/Footer/index.jsx'
import Shop from './Pages/Shop.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'
import FAQ from './Pages/FAQ.jsx'

function App() {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Header />
        <Routes>
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/" element={<Navigate to="/shop" replace />} />
        </Routes>
        <Footer />
      </SearchProvider>
    </BrowserRouter>
  )
}

export default App


