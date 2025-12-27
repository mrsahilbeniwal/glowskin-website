import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

export default function HomePage() {
    const featuredProducts = products.filter(p => p.isBestseller).slice(0, 4);
    const newProducts = products.filter(p => p.isNew).slice(0, 4);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-badge">✨ New Collection</span>
                    <h1 className="hero-title">
                        Glow From <span className="highlight">Within</span>
                    </h1>
                    <p className="hero-subtitle">
                        Clean, effective skincare that nourishes your skin with nature's
                        finest ingredients. Because your skin deserves the best.
                    </p>
                    <div className="hero-actions">
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Shop Now
                        </Link>
                        <Link to="/routines" className="btn btn-outline btn-lg">
                            Build Your Routine
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">50K+</span>
                            <span className="stat-label">Happy Customers</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Clean Ingredients</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">4.9★</span>
                            <span className="stat-label">Average Rating</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="hero-image-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800"
                            alt="Skincare products"
                        />
                    </div>
                    <div className="floating-card card-1">
                        <span>🧴</span>
                        <span>Hydrating Serum</span>
                    </div>
                    <div className="floating-card card-2">
                        <span>⭐</span>
                        <span>4.9 Rating</span>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section categories-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Shop by Category</h2>
                        <p>Find the perfect products for your skincare routine</p>
                    </div>
                    <div className="categories-grid">
                        {categories.filter(c => c.id !== 'all').slice(0, 6).map(category => (
                            <Link
                                key={category.id}
                                to={`/products?category=${category.id}`}
                                className="category-card"
                            >
                                <span className="category-icon">{category.icon}</span>
                                <span className="category-name">{category.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bestsellers Section */}
            <section className="section bestsellers-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Bestsellers</h2>
                        <Link to="/products?sort=popular" className="section-link">
                            View All →
                        </Link>
                    </div>
                    <div className="products-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Values Section */}
            <section className="section values-section">
                <div className="container">
                    <div className="values-grid">
                        <div className="values-content">
                            <span className="values-badge">Our Promise</span>
                            <h2>Clean Beauty, Real Results</h2>
                            <p>
                                We believe in the power of nature. Every GlowSkin product is
                                formulated with carefully selected botanical ingredients that
                                are gentle on your skin and the planet.
                            </p>
                            <div className="values-list">
                                <div className="value-item">
                                    <span className="value-icon">🌱</span>
                                    <div>
                                        <h4>100% Vegan</h4>
                                        <p>No animal-derived ingredients</p>
                                    </div>
                                </div>
                                <div className="value-item">
                                    <span className="value-icon">🐰</span>
                                    <div>
                                        <h4>Cruelty-Free</h4>
                                        <p>Never tested on animals</p>
                                    </div>
                                </div>
                                <div className="value-item">
                                    <span className="value-icon">♻️</span>
                                    <div>
                                        <h4>Sustainable</h4>
                                        <p>Eco-friendly packaging</p>
                                    </div>
                                </div>
                            </div>
                            <Link to="/about" className="btn btn-outline">
                                Learn More
                            </Link>
                        </div>
                        <div className="values-image">
                            <img
                                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600"
                                alt="Natural ingredients"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* New Arrivals Section */}
            <section className="section new-arrivals-section">
                <div className="container">
                    <div className="section-header">
                        <h2>New Arrivals</h2>
                        <Link to="/products?sort=newest" className="section-link">
                            View All →
                        </Link>
                    </div>
                    <div className="products-grid">
                        {newProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Routine Builder CTA */}
            <section className="section routine-cta">
                <div className="container">
                    <div className="cta-content">
                        <span className="cta-icon">✨</span>
                        <h2>Not sure where to start?</h2>
                        <p>
                            Take our quick skin quiz and get a personalized skincare
                            routine tailored just for you.
                        </p>
                        <Link to="/routines" className="btn btn-primary btn-lg">
                            Build My Routine
                        </Link>
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="section reviews-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>What Our Customers Say</h2>
                        <p>Join thousands of happy skincare lovers</p>
                    </div>
                    <div className="reviews-grid">
                        <div className="review-card">
                            <div className="review-rating">★★★★★</div>
                            <p className="review-text">
                                "The Hydrating Rose Serum completely transformed my dry skin!
                                I've never had such a glowy complexion."
                            </p>
                            <div className="review-author">
                                <div className="author-avatar">S</div>
                                <div>
                                    <strong>Sarah M.</strong>
                                    <span>Verified Buyer</span>
                                </div>
                            </div>
                        </div>
                        <div className="review-card">
                            <div className="review-rating">★★★★★</div>
                            <p className="review-text">
                                "Finally found a cleanser that doesn't strip my skin.
                                The Gentle Foam Cleanser is my holy grail!"
                            </p>
                            <div className="review-author">
                                <div className="author-avatar">J</div>
                                <div>
                                    <strong>Jessica K.</strong>
                                    <span>Verified Buyer</span>
                                </div>
                            </div>
                        </div>
                        <div className="review-card">
                            <div className="review-rating">★★★★★</div>
                            <p className="review-text">
                                "The Vitamin C cream is amazing! My dark spots have
                                visibly faded after just 3 weeks."
                            </p>
                            <div className="review-author">
                                <div className="author-avatar">M</div>
                                <div>
                                    <strong>Michelle L.</strong>
                                    <span>Verified Buyer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
