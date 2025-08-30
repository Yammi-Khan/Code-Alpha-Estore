# CodeAlpha E-Store

A modern React-based e-commerce application built with beautiful UI, responsive design, and full shopping cart functionality.

## Features

- 🛍️ **Product Browsing Interface** - Browse products by category with beautiful cards
- 🛒 **Shopping Cart System** - Full cart functionality with quantity controls and total calculation
- 📱 **Product Details Pages** - Comprehensive product information with features and specifications
- ➕ **Add Product Form** - Admin interface to add new products with image upload
- 🎨 **Modern UI Design** - Beautiful gradients, glassmorphism effects, and responsive design
- 🌙 **Dark Mode Support** - Toggle between light and dark themes
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ♿ **Accessibility Features** - ARIA labels, keyboard navigation, and screen reader support

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
CodeAlpha_estore/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddProduct.js          # Product addition form
│   │   ├── AddProduct.css
│   │   ├── Footer.js              # Site footer with newsletter
│   │   ├── Footer.css
│   │   ├── Header.js              # Navigation header with cart
│   │   ├── Header.css
│   │   ├── Home.js                # Main landing page
│   │   ├── Home.css
│   │   ├── ProductDetails.js      # Individual product pages
│   │   ├── ProductDetails.css
│   │   ├── ShoppingCart.js        # Shopping cart sidebar
│   │   └── ShoppingCart.css
│   ├── context/
│   │   ├── CartContext.js         # Shopping cart state management
│   │   └── ThemeContext.js        # Dark/light theme management
│   ├── App.js                     # Main app component with routing
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── reportWebVitals.js
├── package.json
└── README.md
```

## Technologies Used

- **React 18** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing for SPA experience
- **CSS3** - Modern CSS with custom properties, Grid, Flexbox, and animations
- **Context API** - State management for cart and theme
- **Create React App** - Development environment and build tools
- **Web Vitals** - Performance monitoring

## Key Components

### Shopping Cart
- Add/remove items with quantity controls
- Persistent storage using localStorage
- Real-time total calculation
- Responsive sidebar design

### Product Management
- Browse products by category
- Detailed product pages with specifications
- Add new products with form validation
- Image upload with preview

### User Experience
- Smooth animations and transitions
- Dark/light theme toggle
- Mobile-first responsive design
- Accessibility features

## Contributing

This is a demo project for CodeAlpha E-Store. Feel free to extend and modify as needed.

## License

This project is open source and available under the MIT License.
