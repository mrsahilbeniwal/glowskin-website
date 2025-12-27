import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                {/* Newsletter Section */}
                <div className="footer-newsletter">
                    <div className="newsletter-content">
                        <span className="newsletter-icon">✉️</span>
                        <div className="newsletter-text">
                            <h3>Join the Glow Club</h3>
                            <p>Get 15% off your first order and exclusive skincare tips</p>
                        </div>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" className="newsletter-input" />
                            <button type="submit" className="btn btn-primary">Subscribe</button>
                        </form>
                    </div>
                </div>

                {/* Main Footer */}
                <div className="footer-main">
                    <div className="container">
                        <div className="footer-grid">
                            {/* Brand */}
                            <div className="footer-brand">
                                <Link to="/" className="footer-logo">
                                    <span className="logo-icon">🌿</span>
                                    <span className="logo-text">GlowSkin</span>
                                </Link>
                                <p className="footer-description">
                                    Clean, effective skincare for every skin type.
                                    Nature-inspired formulas that deliver real results.
                                </p>
                                <div className="footer-socials">
                                    <a href="#" aria-label="Instagram">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <rect x="2" y="2" width="20" height="20" rx="5" />
                                            <circle cx="12" cy="12" r="4" />
                                            <circle cx="18" cy="6" r="1.5" />
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="TikTok">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="YouTube">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                                            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="Pinterest">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <circle cx="12" cy="12" r="10" />
                                            <path d="M8 15.5c.5 2.5 2 4 4 4 3.5 0 6-3 6-6.5 0-3-2-5-5-5-4 0-6.5 3-6.5 6 0 1.5.5 2.5 1.5 3" />
                                            <path d="M9 21c.5-2 1-4.5 1-7" />
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Shop Links */}
                            <div className="footer-links">
                                <h4>Shop</h4>
                                <ul>
                                    <li><Link to="/products?category=serums">Serums</Link></li>
                                    <li><Link to="/products?category=cleansers">Cleansers</Link></li>
                                    <li><Link to="/products?category=moisturizers">Moisturizers</Link></li>
                                    <li><Link to="/products?category=treatments">Treatments</Link></li>
                                    <li><Link to="/products?category=suncare">Sun Care</Link></li>
                                    <li><Link to="/products">View All</Link></li>
                                </ul>
                            </div>

                            {/* Help Links */}
                            <div className="footer-links">
                                <h4>Help</h4>
                                <ul>
                                    <li><Link to="/contact">Contact Us</Link></li>
                                    <li><Link to="/faq">FAQs</Link></li>
                                    <li><Link to="/shipping">Shipping Info</Link></li>
                                    <li><Link to="/returns">Returns</Link></li>
                                    <li><Link to="/track-order">Track Order</Link></li>
                                </ul>
                            </div>

                            {/* About Links */}
                            <div className="footer-links">
                                <h4>About</h4>
                                <ul>
                                    <li><Link to="/about">Our Story</Link></li>
                                    <li><Link to="/ingredients">Ingredients</Link></li>
                                    <li><Link to="/sustainability">Sustainability</Link></li>
                                    <li><Link to="/careers">Careers</Link></li>
                                    <li><Link to="/press">Press</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-content">
                            <p className="copyright">
                                © {currentYear} GlowSkin. All rights reserved.
                            </p>
                            <div className="footer-legal">
                                <Link to="/privacy">Privacy Policy</Link>
                                <Link to="/terms">Terms of Service</Link>
                                <Link to="/accessibility">Accessibility</Link>
                            </div>
                            <div className="payment-methods">
                                <span>💳</span>
                                <span>🍎</span>
                                <span>🅿️</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
