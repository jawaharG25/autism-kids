// src/components/CustomizationPanel.jsx
import React from 'react';

// Reusable selector component for clarity and touch targets
const SelectorButton = ({ item, category, isSelected, onClick }) => (
    <button
        onClick={() => onClick(category, item)}
        className={`selector-button ${isSelected ? 'active' : ''}`}
        aria-label={`Select ${item.label} for ${category}`}
    >
        {/* Simple color indicator for items */}
        {item.img && <img src={`/assets/${item.img}`} alt={item.label} style={{ width: '40px', height: '40px' }} />}
        
        {/* Color swatch for background/skin tone selection */}
        {item.value && <div style={{ width: '30px', height: '30px', backgroundColor: item.value, borderRadius: '50%' }}></div>}
        
        <span className="button-label">{item.label}</span>
    </button>
);


function CustomizationPanel({ clothingItems, skinTones, activeCategory, setActiveCategory, onItemSelect, currentOutfit }) {
    
    // Determine if an item is currently selected for highlighting
    const isItemSelected = (category, item) => {
        const currentItem = currentOutfit[category];
        if (currentItem && currentItem.id) {
            return currentItem.id === item.id;
        } else if (category === 'skinTone' || category === 'background') {
            return currentOutfit[category] === item.value;
        }
        return false;
    };

    return (
        <div className="customization-panel">
            <h2 className="panel-header">Customize 🎨</h2>

            {/* Category Tabs */}
            <div className="category-tabs">
                {['top', 'bottom', 'accessory', 'skinTone', 'background'].map(cat => (
                    <button 
                        key={cat} 
                        onClick={() => setActiveCategory(cat)}
                        className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                    >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                ))}
            </div>

            {/* Item Selectors (Dynamic based on activeCategory) */}
            <div className="item-selectors">
                
                {/* Clothing, Accessories, Backgrounds */}
                {activeCategory !== 'skinTone' && (
                    <>
                        {(clothingItems[activeCategory] || []).map(item => (
                            <SelectorButton
                                key={item.id}
                                item={item}
                                category={activeCategory}
                                isSelected={isItemSelected(activeCategory, item)}
                                onClick={onItemSelect}
                            />
                        ))}
                    </>
                )}
                
                {/* Skin Tone Selector (A special case for color selection) */}
                {activeCategory === 'skinTone' && (
                    <div className="skin-tone-selectors">
                        {skinTones.map(item => (
                            <SelectorButton
                                key={item.id}
                                item={item}
                                category="skinTone"
                                isSelected={isItemSelected('skinTone', item)}
                                onClick={(cat, { value }) => onItemSelect(cat, value)} // Pass value directly for color
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CustomizationPanel;