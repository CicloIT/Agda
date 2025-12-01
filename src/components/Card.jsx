import React from 'react';
import './Card.css';

export default function Card({ card, handleChoice, flipped, disabled }) {
    const handleClick = () => {
        if (!disabled) {
            handleChoice(card);
        }
    };

    return (
        <div className="card" onClick={handleClick}>
            <div className={flipped ? "flipped" : ""}>
                <div className="front">
                    <img src={card.src} alt="card front" />
                </div>
                <div className="back">
                  
                </div>
            </div>
        </div>
    );
}
