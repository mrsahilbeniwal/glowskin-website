import { categories, skinTypes, ingredients } from '../data/products';
import './FilterSidebar.css';

export default function FilterSidebar({
    filters,
    onFilterChange,
    onClearFilters,
    isOpen,
    onClose
}) {
    const handleCategoryChange = (categoryId) => {
        onFilterChange('category', categoryId);
    };

    const handleSkinTypeChange = (skinTypeId) => {
        const newSkinTypes = filters.skinTypes.includes(skinTypeId)
            ? filters.skinTypes.filter(id => id !== skinTypeId)
            : [...filters.skinTypes, skinTypeId];
        onFilterChange('skinTypes', newSkinTypes);
    };

    const handleIngredientChange = (ingredientId) => {
        const newIngredients = filters.ingredients.includes(ingredientId)
            ? filters.ingredients.filter(id => id !== ingredientId)
            : [...filters.ingredients, ingredientId];
        onFilterChange('ingredients', newIngredients);
    };

    const handlePriceChange = (e, type) => {
        onFilterChange('priceRange', {
            ...filters.priceRange,
            [type]: Number(e.target.value)
        });
    };

    const activeFilterCount =
        (filters.category !== 'all' ? 1 : 0) +
        filters.skinTypes.length +
        filters.ingredients.length +
        (filters.priceRange.min > 0 || filters.priceRange.max < 100 ? 1 : 0);

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`filter-overlay ${isOpen ? 'active' : ''}`}
                onClick={onClose}
            />

            <aside className={`filter-sidebar ${isOpen ? 'active' : ''}`}>
                <div className="filter-header">
                    <h3>Filters</h3>
                    {activeFilterCount > 0 && (
                        <button className="clear-filters" onClick={onClearFilters}>
                            Clear All ({activeFilterCount})
                        </button>
                    )}
                    <button className="filter-close" onClick={onClose} aria-label="Close filters">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="filter-content">
                    {/* Category Filter */}
                    <div className="filter-section">
                        <h4>Category</h4>
                        <div className="filter-options category-options">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    className={`category-btn ${filters.category === cat.id ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange(cat.id)}
                                >
                                    <span className="category-icon">{cat.icon}</span>
                                    <span className="category-name">{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Price Range */}
                    <div className="filter-section">
                        <h4>Price Range</h4>
                        <div className="price-range">
                            <div className="price-inputs">
                                <div className="price-input-group">
                                    <span>$</span>
                                    <input
                                        type="number"
                                        min="0"
                                        max={filters.priceRange.max}
                                        value={filters.priceRange.min}
                                        onChange={(e) => handlePriceChange(e, 'min')}
                                    />
                                </div>
                                <span className="price-separator">—</span>
                                <div className="price-input-group">
                                    <span>$</span>
                                    <input
                                        type="number"
                                        min={filters.priceRange.min}
                                        max="200"
                                        value={filters.priceRange.max}
                                        onChange={(e) => handlePriceChange(e, 'max')}
                                    />
                                </div>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={filters.priceRange.max}
                                onChange={(e) => handlePriceChange(e, 'max')}
                                className="price-slider"
                            />
                        </div>
                    </div>

                    {/* Skin Type Filter */}
                    <div className="filter-section">
                        <h4>Skin Type</h4>
                        <div className="filter-options checkbox-options">
                            {skinTypes.filter(st => st.id !== 'all').map(skinType => (
                                <label key={skinType.id} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={filters.skinTypes.includes(skinType.id)}
                                        onChange={() => handleSkinTypeChange(skinType.id)}
                                    />
                                    <span className="checkbox-custom"></span>
                                    <span className="checkbox-text">{skinType.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Ingredients Filter */}
                    <div className="filter-section">
                        <h4>Key Ingredients</h4>
                        <div className="filter-options checkbox-options">
                            {ingredients.map(ing => (
                                <label key={ing.id} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={filters.ingredients.includes(ing.id)}
                                        onChange={() => handleIngredientChange(ing.id)}
                                    />
                                    <span className="checkbox-custom"></span>
                                    <span className="checkbox-text">{ing.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile Apply Button */}
                <div className="filter-footer">
                    <button className="btn btn-primary" onClick={onClose}>
                        Apply Filters
                    </button>
                </div>
            </aside>
        </>
    );
}
