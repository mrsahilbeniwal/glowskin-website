import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { promoCodes } from '../data/products';
import { useState } from 'react';
import './CartPage.css';

export default function CartPage() {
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

    if (items.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <div className="cart-empty-state">
                        <span className="empty-icon">🛒</span>
                        <h1>Your cart is empty</h1>
                        <p>Looks like you haven't added any products yet.</p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Start Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="page-title">Shopping Cart</h1>

                <div className="cart-layout">
                    {/* Cart Items */}
                    <div className="cart-items-section">
                        <div className="cart-items-header">
                            <span>Product</span>
                            <span>Quantity</span>
                            <span>Total</span>
                        </div>

                        <div className="cart-items-list">
                            {items.map(item => (
                                <div key={item.id} className="cart-item-row">
                                    <div className="cart-item-product">
                                        <img src={item.image} alt={item.name} className="cart-item-img" />
                                        <div className="cart-item-info">
                                            <h3>{item.name}</h3>
                                            <p className="cart-item-category">{item.category}</p>
                                            <p className="cart-item-price">${item.price}</p>
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    <div className="cart-item-quantity">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            −
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            +
                                        </button>
                                    </div>

                                    <div className="cart-item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-actions">
                            <Link to="/products" className="continue-shopping">
                                ← Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="order-summary">
                        <h2>Order Summary</h2>

                        {/* Promo Code */}
                        <div className="promo-section">
                            {promoCode ? (
                                <div className="promo-applied">
                                    <span>✓ {promoCode} applied</span>
                                    <button onClick={removePromo}>Remove</button>
                                </div>
                            ) : (
                                <>
                                    <div className="promo-input-group">
                                        <input
                                            type="text"
                                            placeholder="Promo code"
                                            value={promoInput}
                                            onChange={(e) => setPromoInput(e.target.value)}
                                        />
                                        <button onClick={handleApplyPromo}>Apply</button>
                                    </div>
                                    {promoError && <p className="promo-error">{promoError}</p>}
                                </>
                            )}
                        </div>

                        <div className="summary-details">
                            <div className="summary-row">
                                <span>Subtotal ({items.length} items)</span>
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
                            {subtotal < 50 && shipping > 0 && (
                                <p className="free-shipping-note">
                                    Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                                </p>
                            )}
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="btn btn-primary btn-lg checkout-btn">
                            Proceed to Checkout
                        </Link>

                        <div className="trust-badges">
                            <div className="badge-item">
                                <span>🔒</span>
                                <span>Secure Checkout</span>
                            </div>
                            <div className="badge-item">
                                <span>🚚</span>
                                <span>Free Shipping $50+</span>
                            </div>
                            <div className="badge-item">
                                <span>↩️</span>
                                <span>30-Day Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
