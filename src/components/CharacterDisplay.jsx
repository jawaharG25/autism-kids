// src/components/CharacterDisplay.jsx
import React from 'react';

// Define Z-indexes for correct layering (higher number means on top)
const zIndexMap = {
    bodyBase: 1,
    bottom: 2,
    top: 3,
    accessory: 4,
};

function CharacterDisplay({ outfit, onReset }) {
    
    // --- Styles for the main display area ---
    const backgroundStyle = {
        backgroundColor: outfit.background,
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        position: 'relative',
        transition: 'background-color 0.5s ease', // Smooth transition for sensory comfort
    };

    // --- Style for the character container ---
    const characterContainerStyle = {
        width: '300px',
        height: '500px',
        position: 'relative',
        transform: 'scale(1.2)', // Makes the character large and the focus
    };

    // --- Reusable style for all layered items (absolute positioning) ---
    const itemStyle = (zIndex, isBase = false) => ({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: zIndex,
        objectFit: 'contain',
        
        // CRITICAL FIX: The drop-shadow filter forces the SVG's 'currentColor' 
        // to match the selected skinTone, effectively changing the body color.
        filter: isBase ? `drop-shadow(0 0 0 ${outfit.skinTone})` : 'none',
    });

    return (
        <div style={backgroundStyle}>
            <div style={characterContainerStyle}>
                
                {/* 1. Body Base & Skin Tone */}
                <img 
                    // Path to the SVG file in public/assets/
                    src={`/assets/body_base.svg`} 
                    alt="Character Base"
                    // Apply itemStyle with isBase set to true to enable the skinTone filter
                    style={itemStyle(zIndexMap.bodyBase, true)} 
                />
                
                {/* 2. Bottoms */}
                {/* outfit.bottom is an object like { id: 'b1', img: 'bottom_1.svg', ... } */}
                {outfit.bottom && (
                    <img 
                        src={`/assets/${outfit.bottom.img}`} 
                        alt={outfit.bottom.label} 
                        style={itemStyle(zIndexMap.bottom)} 
                    />
                )}

                {/* 3. Tops */}
                {outfit.top && (
                    <img 
                        src={`/assets/${outfit.top.img}`} 
                        alt={outfit.top.label} 
                        style={itemStyle(zIndexMap.top)} 
                    />
                )}
                
                {/* 4. Accessories */}
                {outfit.accessory && (
                    <img 
                        src={`/assets/${outfit.accessory.img}`} 
                        alt={outfit.accessory.label} 
                        style={itemStyle(zIndexMap.accessory)} 
                    />
                )}
            </div>
            
            {/* Reset Button */}
            <button 
                onClick={onReset} 
                className="reset-button"
            >
                🔄 Clear Outfit
            </button>
        </div>
    );
}

export default CharacterDisplay;