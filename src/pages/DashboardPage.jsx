import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import ProductCard from '../components/ProductCard';
import './DashboardPage.css';

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const {
        orders,
        wishlist,
        loyaltyPoints,
        skinProfile
    } = useUser();

    const tabs = [
        { id: 'overview', label: 'Overview', icon: '🏠' },
        { id: 'orders', label: 'Orders', icon: '📦' },
        { id: 'wishlist', label: 'Wishlist', icon: '❤️' },
        { id: 'routine', label: 'My Routine', icon: '✨' },
        { id: 'rewards', label: 'Rewards', icon: '🎁' }
    ];

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'delivered': return 'status-delivered';
            case 'in transit': return 'status-transit';
            case 'processing': return 'status-processing';
            default: return '';
        }
    };

    return (
        <div className="dashboard-page">
            <div className="container">
                {/* Profile Header */}
                <div className="dashboard-header">
                    <div className="profile-info">
                        <div className="profile-avatar">
                            <span>G</span>
                        </div>
                        <div>
                            <h1>Welcome back!</h1>
                            <p>Manage your account, orders, and skincare routine</p>
                        </div>
                    </div>
                    <div className="points-badge">
                        <span className="points-icon">⭐</span>
                        <div>
                            <span className="points-count">{loyaltyPoints}</span>
                            <span className="points-label">Points</span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-layout">
                    {/* Sidebar */}
                    <aside className="dashboard-sidebar">
                        <nav className="dashboard-nav">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <span className="nav-icon">{tab.icon}</span>
                                    <span className="nav-label">{tab.label}</span>
                                </button>
                            ))}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="dashboard-content">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="tab-content">
                                <div className="stats-grid">
                                    <div className="stat-card">
                                        <span className="stat-icon">📦</span>
                                        <div>
                                            <span className="stat-value">{orders.length}</span>
                                            <span className="stat-name">Total Orders</span>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <span className="stat-icon">❤️</span>
                                        <div>
                                            <span className="stat-value">{wishlist.length}</span>
                                            <span className="stat-name">Saved Items</span>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <span className="stat-icon">⭐</span>
                                        <div>
                                            <span className="stat-value">{loyaltyPoints}</span>
                                            <span className="stat-name">Loyalty Points</span>
                                        </div>
                                    </div>
                                </div>

                                <section className="dashboard-section">
                                    <h2>Recent Orders</h2>
                                    {orders.slice(0, 2).map(order => (
                                        <div key={order.id} className="order-card">
                                            <div className="order-header">
                                                <span className="order-id">{order.id}</span>
                                                <span className={`order-status ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="order-details">
                                                <span className="order-date">{order.date}</span>
                                                <span className="order-total">${order.total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                    <button
                                        className="view-all-btn"
                                        onClick={() => setActiveTab('orders')}
                                    >
                                        View All Orders →
                                    </button>
                                </section>

                                <section className="dashboard-section">
                                    <h2>Your Skin Profile</h2>
                                    <div className="skin-profile-card">
                                        <div className="profile-item">
                                            <span className="item-label">Skin Type</span>
                                            <span className="item-value">{skinProfile.skinType}</span>
                                        </div>
                                        <div className="profile-item">
                                            <span className="item-label">Concerns</span>
                                            <div className="concerns-tags">
                                                {skinProfile.concerns.map(c => (
                                                    <span key={c} className="concern-tag">{c}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div className="tab-content">
                                <h2>Order History</h2>
                                <div className="orders-list">
                                    {orders.map(order => (
                                        <div key={order.id} className="order-card-full">
                                            <div className="order-card-header">
                                                <div>
                                                    <span className="order-id">{order.id}</span>
                                                    <span className="order-date">{order.date}</span>
                                                </div>
                                                <span className={`order-status ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="order-items">
                                                {order.items.map((item, i) => (
                                                    <div key={i} className="order-item">
                                                        <span>{item.name}</span>
                                                        <span>x{item.quantity}</span>
                                                        <span>${item.price}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="order-card-footer">
                                                <span className="order-total">Total: ${order.total.toFixed(2)}</span>
                                                <button className="btn btn-secondary btn-sm">Track Order</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Wishlist Tab */}
                        {activeTab === 'wishlist' && (
                            <div className="tab-content">
                                <h2>My Wishlist</h2>
                                {wishlist.length > 0 ? (
                                    <div className="wishlist-grid">
                                        {wishlist.map(product => (
                                            <ProductCard key={product.id} product={product} />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="empty-state">
                                        <span className="empty-icon">❤️</span>
                                        <h3>No saved items yet</h3>
                                        <p>Start adding products to your wishlist</p>
                                        <Link to="/products" className="btn btn-primary">
                                            Browse Products
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Routine Tab */}
                        {activeTab === 'routine' && (
                            <div className="tab-content">
                                <h2>My Skincare Routine</h2>
                                <div className="routine-sections">
                                    <div className="routine-section">
                                        <h3>☀️ Morning Routine</h3>
                                        <div className="routine-steps">
                                            {skinProfile.routine.morning.map(step => (
                                                <div key={step.step} className="routine-step">
                                                    <span className="step-number">{step.step}</span>
                                                    <div className="step-content">
                                                        <h4>{step.product}</h4>
                                                        <span className="step-time">{step.time}</span>
                                                    </div>
                                                    <span className="check-icon">✓</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="routine-section">
                                        <h3>🌙 Evening Routine</h3>
                                        <div className="routine-steps">
                                            {skinProfile.routine.evening.map(step => (
                                                <div key={step.step} className="routine-step">
                                                    <span className="step-number">{step.step}</span>
                                                    <div className="step-content">
                                                        <h4>{step.product}</h4>
                                                        <span className="step-time">{step.time}</span>
                                                    </div>
                                                    <span className="check-icon">✓</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Rewards Tab */}
                        {activeTab === 'rewards' && (
                            <div className="tab-content">
                                <h2>Loyalty Rewards</h2>
                                <div className="rewards-header">
                                    <div className="points-display">
                                        <span className="big-points">{loyaltyPoints}</span>
                                        <span>Points Available</span>
                                    </div>
                                    <p>Earn 1 point for every $1 spent</p>
                                </div>

                                <div className="rewards-grid">
                                    <div className="reward-card">
                                        <span className="reward-points">100</span>
                                        <h4>$5 Off</h4>
                                        <p>Your next order</p>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            disabled={loyaltyPoints < 100}
                                        >
                                            Redeem
                                        </button>
                                    </div>
                                    <div className="reward-card">
                                        <span className="reward-points">250</span>
                                        <h4>Free Mask</h4>
                                        <p>Any sheet mask</p>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            disabled={loyaltyPoints < 250}
                                        >
                                            Redeem
                                        </button>
                                    </div>
                                    <div className="reward-card">
                                        <span className="reward-points">500</span>
                                        <h4>Free Serum</h4>
                                        <p>Travel size serum</p>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            disabled={loyaltyPoints < 500}
                                        >
                                            Redeem
                                        </button>
                                    </div>
                                    <div className="reward-card featured">
                                        <span className="reward-points">1000</span>
                                        <h4>VIP Status</h4>
                                        <p>Exclusive perks</p>
                                        <button
                                            className="btn btn-primary btn-sm"
                                            disabled={loyaltyPoints < 1000}
                                        >
                                            Redeem
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
