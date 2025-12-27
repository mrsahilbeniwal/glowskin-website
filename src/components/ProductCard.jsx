import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import QuickViewModal from './QuickViewModal';
import './ProductCard.css';

export default function ProductCard({ product }) {
    const [isHovered, setIsHovered] = useState(false);
    const [showQuickView, setShowQuickView] = useState(false);
    const { addItem } = useCart();
    const { isInWishlist, addToWishlist, removeFromWishlist } = useUser();

    const isWishlisted = isInWishlist(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    const handleWishlistClick = (e) => {
        e.stopPropagation();
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const handleQuickAdd = (e) => {
        e.stopPropagation();
        addItem(product);
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span key={i} className={`star ${i <= Math.round(rating) ? '' : 'empty'}`}>
                    ★
                </span>
            );
        }
        return stars;
    };

    return (
        <>
            <article
                className="product-card"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setShowQuickView(true)}
            >
                {/* Image Container */}
                <div className="product-image-container">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                        loading="lazy"
                    />

                    {/* Badges */}
                    <div className="product-badges">
                        {product.isNew && <span className="badge badge-primary">New</span>}
                        {product.isBestseller && <span className="badge badge-secondary">Bestseller</span>}
                        {hasDiscount && <span className="badge badge-sale">-{discountPercent}%</span>}
                    </div>

                    {/* Wishlist Button */}
                    <button
                        className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                        onClick={handleWishlistClick}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </button>

                    {/* Quick Actions */}
                    <div className={`product-actions ${isHovered ? 'active' : ''}`}>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={handleQuickAdd}
                        >
                            Add to Cart
                        </button>
                        <button
                            className="btn btn-secondary btn-sm"
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowQuickView(true);
                            }}
                        >
                            Quick View
                        </button>
                    </div>
                </div>

                {/* Product Info */}
                <div className="product-info">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>

                    <div className="product-rating">
                        <div className="rating">
                            {renderStars(product.rating)}
                        </div>
                        <span className="review-count">({product.reviewCount})</span>
                    </div>

                    <div className="product-price">
                        <span className="current-price">${product.price}</span>
                        {hasDiscount && (
                            <span className="original-price">${product.originalPrice}</span>
                        )}
                    </div>
                </div>
            </article>

            {/* Quick View Modal */}
            {showQuickView && (
                <QuickViewModal
                    product={product}
                    onClose={() => setShowQuickView(false)}
                />
            )}
        </>
    );
}
