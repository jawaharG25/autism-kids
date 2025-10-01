// src/App.jsx
import React, { useState } from 'react';
import CharacterDisplay from './components/CharacterDisplay';
import CustomizationPanel from './components/CustomizationPanel';
import RoutineBuilder from './components/RoutineBuilder';
import { initialOutfit, clothingItems, skinTones } from './data/items';
import './index.css';

function App() {
  const [currentOutfit, setCurrentOutfit] = useState(initialOutfit);
  const [activeCategory, setActiveCategory] = useState('top'); // Default panel view

  // Function to update the character's appearance
  const handleItemSelect = (category, item) => {
    setCurrentOutfit(prev => ({
      ...prev,
      [category]: item,
    }));
    // **Idea for Sensory Feedback:** Play a gentle sound effect here!
    // const audio = new Audio('/assets/sounds/click.mp3'); audio.play();
  };

  const handleReset = () => {
    setCurrentOutfit(initialOutfit);
  };
  
  return (
    <div className="app-container">
      <h1 className="app-title">Sensory Dress-Up Adventure 🧩</h1>
      
      <div className="main-content">
          
        {/* Left Sidebar: Customization Panel */}
        <CustomizationPanel
          clothingItems={clothingItems}
          skinTones={skinTones}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onItemSelect={handleItemSelect}
          currentOutfit={currentOutfit}
        />

        {/* Center: Character Display Area */}
        <CharacterDisplay 
          outfit={currentOutfit} 
          onReset={handleReset}
        />
        
        {/* Right Sidebar: Routine/Save Area */}
        <RoutineBuilder 
          currentOutfit={currentOutfit}
          setCurrentOutfit={setCurrentOutfit} 
        />
      </div>
    </div>
  );
}

export default App;