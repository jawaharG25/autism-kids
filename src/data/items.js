// src/data/items.js

export const initialOutfit = {
    skinTone: '#f8d2b7',
    top: null,
    bottom: null,
    accessory: null,
    background: '#add8e6',
};

// Data for all clothing items, categorized
export const clothingItems = {
    // UPDATED to use .svg files
    top: [
        { id: 't1', img: 'top_1.svg', label: 'Red T-Shirt', color: '#F44336' },
        { id: 't2', img: 'top_2.svg', label: 'Striped Top', color: '#4DB6AC' },
        { id: 't3', img: 'top_3.svg', label: 'Yellow Sweater', color: '#FFEB3B' },
    ],
    // UPDATED to use .svg files
    bottom: [
        { id: 'b1', img: 'bottom_1.svg', label: 'Blue Jeans', color: '#2196F3' },
        { id: 'b2', img: 'bottom_2.svg', label: 'Green Skirt', color: '#4CAF50' },
    ],
    // UPDATED to use .svg files
    accessory: [
        { id: 'a1', img: 'accessory_1.svg', label: 'Star Hat', color: '#FFC107' },
        { id: 'a2', img: 'accessory_2.svg', label: 'Round Glasses', color: '#90A4AE' },
    ],
    background: [
        { id: 'bg1', type: 'color', value: '#add8e6', label: 'Sky Blue' },
        { id: 'bg2', type: 'color', value: '#d0f0c0', label: 'Grass Green' },
        { id: 'bg3', type: 'color', value: '#fffacd', label: 'Calm Yellow' },
    ]
};

export const skinTones = [
    { id: 'sk1', value: '#f8d2b7', label: 'Light' },
    { id: 'sk2', value: '#e2a785', label: 'Medium' },
    { id: 'sk3', value: '#c38860', label: 'Dark' },
];