// src/components/RoutineBuilder.jsx
import React, { useState, useEffect } from 'react';

// Fixed slots for routine building
const routineSlots = ['Morning', 'School', 'Playtime', 'Bedtime'];

function RoutineBuilder({ currentOutfit, setCurrentOutfit }) {
    const [savedRoutines, setSavedRoutines] = useState({});

    // Load saved routines from localStorage on initial render
    useEffect(() => {
        const routines = JSON.parse(localStorage.getItem('dressUpRoutines') || '{}');
        setSavedRoutines(routines);
    }, []);

    // Save the current outfit to a slot
    const saveOutfit = (slot) => {
        // Deep copy the outfit to ensure it's saved as a fixed state
        const newRoutines = { ...savedRoutines, [slot]: JSON.parse(JSON.stringify(currentOutfit)) };
        localStorage.setItem('dressUpRoutines', JSON.stringify(newRoutines));
        setSavedRoutines(newRoutines);
        
        // **Immediate Visual/Auditory Feedback is important**
        alert(`${slot} outfit saved! ✅`);
    };

    // Load the outfit from a slot
    const loadOutfit = (slot) => {
        if (savedRoutines[slot]) {
            setCurrentOutfit(savedRoutines[slot]);
            alert(`Loaded outfit for ${slot}! ➡️`);
        }
    };

    return (
        <div className="routine-builder">
            <h3 className="panel-header">Routine Builder 🗓️</h3>
            <p className="routine-tip">
                Use slots to save outfits for daily activities. This helps with **routine and predictability**.
            </p>

            <div className="routine-slots-container">
                {routineSlots.map(slot => (
                    <div key={slot} className="routine-slot">
                        <strong>{slot}</strong>
                        <button 
                            onClick={() => saveOutfit(slot)} 
                            className="routine-save-button"
                            aria-label={`Save current outfit to ${slot} slot`}
                        >
                            SAVE
                        </button>
                        {savedRoutines[slot] && (
                            <button 
                                onClick={() => loadOutfit(slot)} 
                                className="routine-load-button"
                                aria-label={`Load saved outfit from ${slot} slot`}
                            >
                                LOAD
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RoutineBuilder;