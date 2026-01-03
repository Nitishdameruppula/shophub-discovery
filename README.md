# ShopHub - E-commerce Product Discovery Platform

A modern, responsive e-commerce product discovery platform built with React 19 and Vite, featuring dynamic product filtering, multi-page routing, search functionality, and mobile-first responsive design.

## 🌟 Features

- **Multi-Page Architecture**: React Router powered navigation with dedicated pages for Shop, About, Contact, and FAQ
- **Product Discovery**: Browse products from FakeStore API with real-time data fetching
- **Advanced Filtering**: Filter by category and price range with instant results
- **Global Search**: Real-time search across product titles and descriptions (persists across pages)
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop views
- **Modern UI/UX**: Clean, intuitive interface with smooth animations and gradient styling
- **SEO Optimized**: Proper meta tags, schema markup, and semantic HTML
- **Performance**: Optimized with Vite, efficient state management with React Context
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation support

## 📋 Project Structure

```
ShopHub/
├── src/
│   ├── Components/
│   │   ├── Header/          # Header with navigation and search
│   │   ├── Filter/          # Sidebar filters (category & price)
│   │   ├── Products/        # Product grid display
│   │   └── Footer/          # Footer section
│   ├── Pages/
│   │   ├── Shop.jsx         # Main shop page with filtering
│   │   ├── About.jsx        # Company information
│   │   ├── Contact.jsx      # Contact form & info
│   │   └── FAQ.jsx          # Expandable FAQ items
│   ├── Context/
│   │   └── SearchContext.jsx  # Global search state management
│   ├── App.jsx              # Main router configuration
│   ├── App.css              # Global styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global reset styles
├── public/
│   └── _redirects           # Netlify routing configuration
├── index.html               # HTML with SEO meta tags
├── package.json             # Project dependencies
└── vite.config.js          # Vite configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/shophub-discovery.git
cd shophub-discovery
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:5174 in your browser

### Build for Production
```bash
npm run build
npm run preview
```
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173/` (or the next available port)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Implementation

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px

### Component Breakdown

#### Header
- Prominent title and tagline
- Search bar with real-time filtering
- Responsive text sizing

#### Filter Sidebar
- Category selection with radio buttons
- Price range inputs with slider control
- Reset filters button
- Sticky positioning on desktop, full-width on mobile

#### Products Grid
- Adaptive grid layout (auto-fill with minimum 250px cards)
- Product images with category badges
- Product ratings and pricing
- Add to cart button
- Hover effects for interactivity

#### Footer
- About section
- Quick links
- Contact information
- Social media links
- Responsive multi-column layout

## 🔌 API Integration

The application uses the **FakeStore API** for product data:
- **Endpoint**: `https://fakestoreapi.com/products`
- **Data Fetched On**: Component mount using `useEffect`
- **Categories**: Electronics, Jewelery, Men's Clothing, Women's Clothing

## 🎯 State Management

Uses React Hooks for efficient state management:
- `useState` for filter states (category, price, search)
- `useEffect` for API calls and filtering logic

## 🔍 SEO Implementation

- ✅ Descriptive page title: "Discover Products - Shop Quality Items at Great Prices"
- ✅ Meta description included
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card markup
- ✅ Schema.org JSON-LD markup (Organization and WebSite)
- ✅ Semantic HTML elements (h1, h2, article, section, etc.)
- ✅ Alt text for all product images
- ✅ Proper heading hierarchy
- ✅ Canonical URL

## 🎯 Code Quality

- ✅ Clean component structure with single responsibility
- ✅ Proper naming conventions (PascalCase for components, camelCase for functions/variables)
- ✅ Minimal external dependencies (React + React-DOM only)
- ✅ Efficient filtering logic
- ✅ Responsive CSS with mobile-first approach
- ✅ Accessibility features (ARIA labels, semantic HTML)

## 📱 Responsive Features

- Flexible grid layouts that adapt to screen size
- Touch-friendly buttons and inputs
- Optimized image sizing
- Responsive typography
- Mobile-optimized navigation and filters
- Proper spacing and padding for all devices

## 🔧 Technologies Used

- **React 19.2.0** - UI framework
- **Vite 7.2.4** - Build tool and dev server
- **CSS3** - Styling with flexbox and CSS Grid
- **FakeStore API** - Mock data source

## 📄 Performance Optimizations

- Minimized DOM elements
- Efficient CSS Grid layout
- CSS transitions instead of JavaScript animations
- Optimized re-renders with proper state management
- Lazy loading of product images (browser native)

## 🌐 Deployment

The application is ready for deployment on:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

### Build Output
- Optimized bundle in `dist/` folder
- Production-ready assets

## 📝 Component Props

### Header
- `searchQuery`: Current search query string
- `onSearchChange`: Callback for search input changes

### Filter
- `selectedCategory`: Currently selected category
- `onCategoryChange`: Callback for category change
- `priceRange`: Object with min and max price values
- `onPriceChange`: Callback for price range changes

### Products
- `products`: Array of product objects
- `loading`: Boolean indicating loading state
- `error`: Error message if any

## 🎓 Learning Resources

This project demonstrates:
- React hooks usage (useState, useEffect)
- Component composition and reusability
- State lifting and prop passing
- API integration in React
- Responsive design techniques
- CSS Grid and Flexbox
- SEO best practices

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to fork, create a branch, and submit a pull request.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with ❤️ using React and Vite**

