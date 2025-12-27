import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import './CheckoutPage.css';

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { items, subtotal, discount, shipping, total, clearCart } = useCart();
    const { addOrder, addPoints } = useUser();

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        apartment: '',
        city: '',
        state: '',
        zipCode: '',
        phone: '',
        paymentMethod: 'card',
        cardNumber: '',
        cardExpiry: '',
        cardCvc: ''
    });
    const [orderComplete, setOrderComplete] = useState(false);
    const [orderId, setOrderId] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (step === 1) {
            setStep(2);
        } else if (step === 2) {
            // Generate order ID
            const newOrderId = `ORD-${Date.now().toString().slice(-6)}`;
            setOrderId(newOrderId);

            // Add order to user history
            addOrder({
                id: newOrderId,
                date: new Date().toISOString().split('T')[0],
                status: 'Processing',
                items: items.map(item => ({
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                total: total
            });

            // Add loyalty points (1 point per dollar)
            addPoints(Math.floor(total));

            // Clear cart
            clearCart();

            // Show confirmation
            setOrderComplete(true);
        }
    };

    if (orderComplete) {
        return (
            <div className="checkout-page">
                <div className="container">
                    <div className="order-confirmation">
                        <div className="confirmation-icon">✓</div>
                        <h1>Order Confirmed!</h1>
                        <p className="order-id">Order #{orderId}</p>
                        <p className="confirmation-message">
                            Thank you for your purchase! We've sent a confirmation email to <strong>{formData.email}</strong>
                        </p>
                        <div className="confirmation-details">
                            <div className="detail-item">
                                <span>🚚</span>
                                <div>
                                    <strong>Estimated Delivery</strong>
                                    <p>3-5 business days</p>
                                </div>
                            </div>
                            <div className="detail-item">
                                <span>⭐</span>
                                <div>
                                    <strong>Points Earned</strong>
                                    <p>{Math.floor(total)} loyalty points</p>
                                </div>
                            </div>
                        </div>
                        <div className="confirmation-actions">
                            <button
                                className="btn btn-primary btn-lg"
                                onClick={() => navigate('/dashboard')}
                            >
                                View Order Status
                            </button>
                            <button
                                className="btn btn-outline"
                                onClick={() => navigate('/products')}
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="checkout-page">
            <div className="container">
                <div className="checkout-header">
                    <h1>Checkout</h1>
                    <div className="checkout-steps">
                        <div className={`step ${step >= 1 ? 'active' : ''}`}>
                            <span className="step-number">1</span>
                            <span className="step-label">Shipping</span>
                        </div>
                        <div className="step-line"></div>
                        <div className={`step ${step >= 2 ? 'active' : ''}`}>
                            <span className="step-number">2</span>
                            <span className="step-label">Payment</span>
                        </div>
                    </div>
                </div>

                <div className="checkout-layout">
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        {step === 1 && (
                            <div className="form-section">
                                <h2>Contact Information</h2>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="form-input"
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>

                                <h2>Shipping Address</h2>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        className="form-input"
                                        placeholder="Street address"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Apartment, suite, etc. (optional)</label>
                                    <input
                                        type="text"
                                        name="apartment"
                                        value={formData.apartment}
                                        onChange={handleInputChange}
                                        className="form-input"
                                    />
                                </div>

                                <div className="form-row form-row-3">
                                    <div className="form-group">
                                        <label className="form-label">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={formData.zipCode}
                                            onChange={handleInputChange}
                                            className="form-input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="form-input"
                                        placeholder="For delivery updates"
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg submit-btn">
                                    Continue to Payment
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-section">
                                <button
                                    type="button"
                                    className="back-btn"
                                    onClick={() => setStep(1)}
                                >
                                    ← Back to Shipping
                                </button>

                                <h2>Payment Method</h2>
                                <div className="payment-methods">
                                    <label className={`payment-option ${formData.paymentMethod === 'card' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="card"
                                            checked={formData.paymentMethod === 'card'}
                                            onChange={handleInputChange}
                                        />
                                        <span className="payment-icon">💳</span>
                                        <span>Credit / Debit Card</span>
                                    </label>
                                    <label className={`payment-option ${formData.paymentMethod === 'paypal' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="paypal"
                                            checked={formData.paymentMethod === 'paypal'}
                                            onChange={handleInputChange}
                                        />
                                        <span className="payment-icon">🅿️</span>
                                        <span>PayPal</span>
                                    </label>
                                    <label className={`payment-option ${formData.paymentMethod === 'apple' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="apple"
                                            checked={formData.paymentMethod === 'apple'}
                                            onChange={handleInputChange}
                                        />
                                        <span className="payment-icon">🍎</span>
                                        <span>Apple Pay</span>
                                    </label>
                                </div>

                                {formData.paymentMethod === 'card' && (
                                    <div className="card-details">
                                        <div className="form-group">
                                            <label className="form-label">Card Number</label>
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                                className="form-input"
                                                placeholder="1234 5678 9012 3456"
                                                required
                                            />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Expiry Date</label>
                                                <input
                                                    type="text"
                                                    name="cardExpiry"
                                                    value={formData.cardExpiry}
                                                    onChange={handleInputChange}
                                                    className="form-input"
                                                    placeholder="MM/YY"
                                                    required
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">CVC</label>
                                                <input
                                                    type="text"
                                                    name="cardCvc"
                                                    value={formData.cardCvc}
                                                    onChange={handleInputChange}
                                                    className="form-input"
                                                    placeholder="123"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="shipping-summary">
                                    <h3>Shipping to:</h3>
                                    <p>
                                        {formData.firstName} {formData.lastName}<br />
                                        {formData.address}{formData.apartment && `, ${formData.apartment}`}<br />
                                        {formData.city}, {formData.state} {formData.zipCode}
                                    </p>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg submit-btn">
                                    Place Order - ${total.toFixed(2)}
                                </button>
                            </div>
                        )}
                    </form>

                    {/* Order Summary Sidebar */}
                    <div className="checkout-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-items">
                            {items.map(item => (
                                <div key={item.id} className="summary-item">
                                    <div className="summary-item-image">
                                        <img src={item.image} alt={item.name} />
                                        <span className="quantity-badge">{item.quantity}</span>
                                    </div>
                                    <div className="summary-item-info">
                                        <h4>{item.name}</h4>
                                        <p>${item.price}</p>
                                    </div>
                                    <span className="summary-item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="summary-totals">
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
                    </div>
                </div>
            </div>
        </div>
    );
}
