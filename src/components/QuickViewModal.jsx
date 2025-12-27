import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import './QuickViewModal.css';

export default function QuickViewModal({ product, onClose }) {
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useCart();
    const { isInWishlist, addToWishlist, removeFromWishlist } = useUser();

    const isWishlisted = isInWishlist(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;

    const handleAddToCart = () => {
        addItem(product, quantity);
        onClose();
    };

    const handleWishlistClick = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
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
            <div className="modal-backdrop active" onClick={onClose} />
            <div className="quick-view-modal active">
                <button className="modal-close" onClick={onClose} aria-label="Close">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className="modal-content">
                    {/* Product Image */}
                    <div className="modal-image">
                        <img src={product.image} alt={product.name} />
                        <div className="product-badges">
                            {product.isNew && <span className="badge badge-primary">New</span>}
                            {product.isBestseller && <span className="badge badge-secondary">Bestseller</span>}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="modal-details">
                        <span className="modal-category">{product.category}</span>
                        <h2 className="modal-title">{product.name}</h2>

                        <div className="modal-rating">
                            <div className="rating">
                                {renderStars(product.rating)}
                            </div>
                            <span className="review-count">{product.reviewCount} reviews</span>
                        </div>

                        <div className="modal-price">
                            <span className="current-price">${product.price}</span>
                            {hasDiscount && (
                                <span className="original-price">${product.originalPrice}</span>
                            )}
                        </div>

                        <p className="modal-description">{product.description}</p>

                        {/* Skin Types */}
                        <div className="modal-section">
                            <h4>Best For</h4>
                            <div className="skin-types">
                                {product.skinType.map(type => (
                                    <span key={type} className="skin-type-tag">{type}</span>
                                ))}
                            </div>
                        </div>

                        {/* Key Ingredients */}
                        <div className="modal-section">
                            <h4>Key Ingredients</h4>
                            <div className="ingredients">
                                {product.ingredients.map(ing => (
                                    <span key={ing} className="ingredient-tag">{ing.replace('-', ' ')}</span>
                                ))}
                            </div>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="modal-actions">
                            <div className="quantity-selector">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    disabled={quantity <= 1}
                                >
                                    −
                                </button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)}>+</button>
                            </div>

                            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                                Add to Cart - ${(product.price * quantity).toFixed(2)}
                            </button>

                            <button
                                className={`wishlist-btn-modal ${isWishlisted ? 'active' : ''}`}
                                onClick={handleWishlistClick}
                                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                            >
                                <svg width="22" height="22" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                        </div>

                        {/* Stock Status */}
                        <div className="stock-status">
                            {product.stock > 10 ? (
                                <span className="in-stock">✓ In Stock</span>
                            ) : product.stock > 0 ? (
                                <span className="low-stock">Only {product.stock} left!</span>
                            ) : (
                                <span className="out-of-stock">Out of Stock</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
