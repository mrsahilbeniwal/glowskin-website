import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import './ProductsPage.css';

export default function ProductsPage() {
    const [searchParams] = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popular');

    const [filters, setFilters] = useState({
        category: searchParams.get('category') || 'all',
        skinTypes: [],
        ingredients: [],
        priceRange: { min: 0, max: 100 }
    });

    const handleFilterChange = (filterType, value) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };

    const handleClearFilters = () => {
        setFilters({
            category: 'all',
            skinTypes: [],
            ingredients: [],
            priceRange: { min: 0, max: 100 }
        });
    };

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Search filter
        const search = searchParams.get('search');
        if (search) {
            const searchLower = search.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower) ||
                p.category.toLowerCase().includes(searchLower)
            );
        }

        // Category filter
        if (filters.category !== 'all') {
            result = result.filter(p => p.category === filters.category);
        }

        // Skin type filter
        if (filters.skinTypes.length > 0) {
            result = result.filter(p =>
                filters.skinTypes.some(st => p.skinType.includes(st))
            );
        }

        // Ingredients filter
        if (filters.ingredients.length > 0) {
            result = result.filter(p =>
                filters.ingredients.some(ing => p.ingredients.includes(ing))
            );
        }

        // Price filter
        result = result.filter(p =>
            p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
        );

        // Sorting
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'popular':
            default:
                result.sort((a, b) => b.reviewCount - a.reviewCount);
        }

        return result;
    }, [filters, sortBy, searchParams]);

    const activeFilterCount =
        (filters.category !== 'all' ? 1 : 0) +
        filters.skinTypes.length +
        filters.ingredients.length +
        (filters.priceRange.min > 0 || filters.priceRange.max < 100 ? 1 : 0);

    return (
        <div className="products-page">
            <div className="container">
                {/* Page Header */}
                <div className="page-header">
                    <div className="page-header-content">
                        <h1>All Products</h1>
                        <p>{filteredProducts.length} products</p>
                    </div>
                    <div className="page-header-actions">
                        {/* Mobile Filter Toggle */}
                        <button
                            className="filter-toggle"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="4" y1="21" x2="4" y2="14" />
                                <line x1="4" y1="10" x2="4" y2="3" />
                                <line x1="12" y1="21" x2="12" y2="12" />
                                <line x1="12" y1="8" x2="12" y2="3" />
                                <line x1="20" y1="21" x2="20" y2="16" />
                                <line x1="20" y1="12" x2="20" y2="3" />
                                <line x1="1" y1="14" x2="7" y2="14" />
                                <line x1="9" y1="8" x2="15" y2="8" />
                                <line x1="17" y1="16" x2="23" y2="16" />
                            </svg>
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="filter-count">{activeFilterCount}</span>
                            )}
                        </button>

                        {/* Sort Dropdown */}
                        <div className="sort-dropdown">
                            <label>Sort by:</label>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="popular">Most Popular</option>
                                <option value="newest">Newest</option>
                                <option value="rating">Highest Rated</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="products-layout">
                    {/* Filter Sidebar */}
                    <FilterSidebar
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onClearFilters={handleClearFilters}
                        isOpen={isFilterOpen}
                        onClose={() => setIsFilterOpen(false)}
                    />

                    {/* Products Grid */}
                    <div className="products-content">
                        {filteredProducts.length > 0 ? (
                            <div className="products-grid">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="no-products">
                                <span className="no-products-icon">🔍</span>
                                <h3>No products found</h3>
                                <p>Try adjusting your filters or search terms</p>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleClearFilters}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
