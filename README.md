# 🌿 GlowSkin - Premium Skincare E-commerce

A comprehensive, premium skincare e-commerce platform built with React and Vite. Inspired by Kylie Cosmetics with a minimalist aesthetic and fresh fruity color palette.

![GlowSkin](https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800)

## ✨ Features

### 🛍️ Product Catalog
- Beautiful grid layout showcasing skincare products
- Advanced filtering by category, price range, skin type, and ingredients
- Smart sorting options (price, popularity, newest arrivals)
- Quick view modals with product details
- Add to cart functionality with quantity selection

### 🛒 Shopping Cart & Checkout
- Persistent shopping cart using localStorage
- Cart sidebar with item management
- Promo code validation system (try: `GLOWUP20`, `NEWGLOW`, `FREESHIP`)
- Streamlined multi-step checkout process
- Order confirmation with loyalty points

### 👤 User Dashboard
- Personal account management
- Order history and tracking
- Skincare routine tracker for personalized routines
- Loyalty rewards program
- Saved favorites and wishlists

### 📖 Brand Story
- About section highlighting brand values
- Brand mission and ingredient philosophy
- Professional storytelling that builds trust

### 🔍 Additional Features
- Search functionality
- Product reviews and ratings
- Responsive design (mobile, tablet, desktop)
- Touch-friendly interface
- SEO optimized

## 🎨 Design

- **Minimalist UI/UX**: Clean, professional interface with plenty of white space
- **Fresh Color Palette**: Soft fruity tones including peach, mint green, and coral accents
- **Modern Typography**: Inter + Playfair Display fonts
- **Smooth Animations**: Subtle hover effects and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/glowskin.git

# Navigate to project directory
cd glowskin

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM 7
- **Styling**: Vanilla CSS with CSS Custom Properties
- **State Management**: React Context API
- **Storage**: localStorage for cart persistence

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── CartSidebar.jsx
│   ├── QuickViewModal.jsx
│   └── FilterSidebar.jsx
├── pages/               # Page components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── DashboardPage.jsx
│   └── AboutPage.jsx
├── context/             # React Context providers
│   ├── CartContext.jsx
│   └── UserContext.jsx
├── data/                # Static data
│   └── products.js
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles & design system
```

## 🎁 Promo Codes

| Code | Discount |
|------|----------|
| `GLOWUP20` | 20% off |
| `NEWGLOW` | 15% off |
| `FREESHIP` | Free shipping |

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: 769px - 1024px
- Large Desktop: > 1024px

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Sahil Beniwal**

---

Made with ❤️ and ☕
