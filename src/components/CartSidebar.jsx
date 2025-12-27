import { useCart } from '../context/CartContext';
import { promoCodes } from '../data/products';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './CartSidebar.css';

export default function CartSidebar({ isOpen, onClose }) {
    const {
        items,
        subtotal,
        discount,
        shipping,
        total,
        promoCode,
        removeItem,
        updateQuantity,
        applyPromo,
        removePromo
    } = useCart();

    const [promoInput, setPromoInput] = useState('');
    const [promoError, setPromoError] = useState('');

    const handleApplyPromo = () => {
        const code = promoInput.toUpperCase().trim();
        if (promoCodes[code]) {
            applyPromo(code, promoCodes[code].discount, promoCodes[code].freeShipping);
            setPromoError('');
            setPromoInput('');
        } else {
            setPromoError('Invalid promo code');
        }
    };

    return (
        <>
            <div
                className={`cart-overlay ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            />
            <aside className={`cart-sidebar ${isOpen ? 'active' : ''}`}>
                <div className="cart-header">
                    <h3>Your Cart</h3>
                    <button className="cart-close" onClick={onClose} aria-label="Close cart">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="cart-content">
                    {items.length === 0 ? (
                        <div className="cart-empty">
                            <span className="cart-empty-icon">🛍️</span>
                            <p>Your cart is empty</p>
                            <button className="btn btn-primary" onClick={onClose}>
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {items.map(item => (
                                    <div key={item.id} className="cart-item">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="cart-item-image"
                                        />
                                        <div className="cart-item-details">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="cart-item-price">${item.price}</p>
                                            <div className="cart-item-quantity">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    aria-label="Decrease quantity"
                                                >
                                                    −
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    aria-label="Increase quantity"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            className="cart-item-remove"
                                            onClick={() => removeItem(item.id)}
                                            aria-label="Remove item"
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="3,6 5,6 21,6" />
                                                <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6M8,6V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-promo">
                                {promoCode ? (
                                    <div className="promo-applied">
                                        <span>✓ {promoCode} applied</span>
                                        <button onClick={removePromo}>Remove</button>
                                    </div>
                                ) : (
                                    <div className="promo-input">
                                        <input
                                            type="text"
                                            placeholder="Promo code"
                                            value={promoInput}
                                            onChange={(e) => setPromoInput(e.target.value)}
                                        />
                                        <button onClick={handleApplyPromo}>Apply</button>
                                    </div>
                                )}
                                {promoError && <p className="promo-error">{promoError}</p>}
                            </div>

                            <div className="cart-summary">
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="summary-row discount">
                                        <span>Discount</span>
                                        <span>-${discount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="cart-actions">
                                <Link
                                    to="/checkout"
                                    className="btn btn-primary btn-lg"
                                    onClick={onClose}
                                    style={{ width: '100%' }}
                                >
                                    Checkout
                                </Link>
                                <Link
                                    to="/cart"
                                    className="btn btn-secondary"
                                    onClick={onClose}
                                    style={{ width: '100%' }}
                                >
                                    View Cart
                                </Link>
                            </div>
                        </>
                    )}
                </div>

                {subtotal > 0 && subtotal < 50 && (
                    <div className="cart-banner">
                        <span>🚚</span>
                        Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                    </div>
                )}
            </aside>
        </>
    );
}
