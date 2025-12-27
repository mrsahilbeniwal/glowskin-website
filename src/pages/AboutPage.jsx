import { Link } from 'react-router-dom';
import './AboutPage.css';

export default function AboutPage() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="hero-content">
                        <span className="hero-badge">Our Story</span>
                        <h1>Born from a Love of <span className="highlight">Natural Beauty</span></h1>
                        <p>
                            We believe that truly effective skincare comes from nature's finest ingredients,
                            combined with cutting-edge science. GlowSkin was founded to bridge the gap between
                            clean beauty and real, visible results.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section mission-section">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-image">
                            <img
                                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600"
                                alt="Natural ingredients"
                            />
                        </div>
                        <div className="mission-content">
                            <span className="section-badge">Our Mission</span>
                            <h2>Clean Beauty Without Compromise</h2>
                            <p>
                                At GlowSkin, we're on a mission to revolutionize skincare. We refuse to
                                compromise between what's good for your skin and what's good for the planet.
                                Every product we create is thoughtfully formulated with powerful botanicals
                                and backed by science.
                            </p>
                            <p>
                                We source our ingredients from sustainable farms around the world, ensuring
                                that every drop of our serums and every dollop of our creams delivers the
                                best that nature has to offer.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section values-section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-badge">Our Values</span>
                        <h2>What We Stand For</h2>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <span className="value-icon">🌱</span>
                            <h3>100% Vegan</h3>
                            <p>
                                All our products are completely plant-based. No animal-derived
                                ingredients, ever. We believe in beauty that's kind to all living beings.
                            </p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">🐰</span>
                            <h3>Cruelty-Free</h3>
                            <p>
                                We never test on animals and work only with suppliers who share our
                                commitment to cruelty-free practices. Leaping Bunny certified.
                            </p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">♻️</span>
                            <h3>Sustainable</h3>
                            <p>
                                Our packaging is made from recycled and recyclable materials. We're
                                working toward becoming completely carbon-neutral by 2025.
                            </p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">🔬</span>
                            <h3>Science-Backed</h3>
                            <p>
                                Every formula is developed with dermatologists and tested extensively
                                to ensure safety and efficacy. Results you can see and feel.
                            </p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">🌍</span>
                            <h3>Ethically Sourced</h3>
                            <p>
                                We partner directly with farmers and communities to source our
                                ingredients, ensuring fair wages and sustainable practices.
                            </p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">💜</span>
                            <h3>Inclusive Beauty</h3>
                            <p>
                                Skincare should work for everyone. Our products are formulated to
                                be effective and safe for all skin types and tones.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ingredients Section */}
            <section className="section ingredients-section">
                <div className="container">
                    <div className="ingredients-grid">
                        <div className="ingredients-content">
                            <span className="section-badge">Our Ingredients</span>
                            <h2>Nature's Most Powerful Actives</h2>
                            <p>
                                We carefully select each ingredient for its proven benefits.
                                Our formulas combine time-tested botanicals with cutting-edge
                                skincare science.
                            </p>
                            <div className="ingredient-list">
                                <div className="ingredient-item">
                                    <span className="ingredient-icon">💧</span>
                                    <div>
                                        <h4>Hyaluronic Acid</h4>
                                        <p>Deep hydration for plump, dewy skin</p>
                                    </div>
                                </div>
                                <div className="ingredient-item">
                                    <span className="ingredient-icon">🍊</span>
                                    <div>
                                        <h4>Vitamin C</h4>
                                        <p>Brightens and protects against damage</p>
                                    </div>
                                </div>
                                <div className="ingredient-item">
                                    <span className="ingredient-icon">🌿</span>
                                    <div>
                                        <h4>Niacinamide</h4>
                                        <p>Minimizes pores and evens skin tone</p>
                                    </div>
                                </div>
                                <div className="ingredient-item">
                                    <span className="ingredient-icon">🌹</span>
                                    <div>
                                        <h4>Rose Extract</h4>
                                        <p>Soothes and adds natural radiance</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="ingredients-image">
                            <img
                                src="https://images.unsplash.com/photo-1617897903246-719242758050?w=600"
                                alt="Skincare ingredients"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section team-section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-badge">Our Team</span>
                        <h2>The People Behind GlowSkin</h2>
                        <p>A passionate team dedicated to bringing you the best in skincare</p>
                    </div>
                    <div className="team-grid">
                        <div className="team-card">
                            <div className="team-avatar">
                                <span>SE</span>
                            </div>
                            <h3>Sarah Ellis</h3>
                            <span className="team-role">Founder & CEO</span>
                            <p>
                                Former cosmetic chemist with 15+ years in the beauty industry.
                                Passionate about clean formulations.
                            </p>
                        </div>
                        <div className="team-card">
                            <div className="team-avatar">
                                <span>DK</span>
                            </div>
                            <h3>Dr. Kim</h3>
                            <span className="team-role">Head of R&D</span>
                            <p>
                                Board-certified dermatologist leading our product development
                                and clinical testing programs.
                            </p>
                        </div>
                        <div className="team-card">
                            <div className="team-avatar">
                                <span>MW</span>
                            </div>
                            <h3>Maya Williams</h3>
                            <span className="team-role">Creative Director</span>
                            <p>
                                Award-winning designer shaping our brand's visual identity
                                and customer experience.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Glow Journey?</h2>
                        <p>
                            Discover the power of clean, effective skincare.
                            Your skin will thank you.
                        </p>
                        <div className="cta-actions">
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Shop Now
                            </Link>
                            <Link to="/routines" className="btn btn-outline btn-lg">
                                Build Your Routine
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
