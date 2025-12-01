import React, { useState, useEffect } from 'react';
import './App.css';
import Card from './components/Card';
const cardImages = [
  { "src": "/Pantalon2.webp", matched: false },
  { "src": "/Pollera2.webp", matched: false },
  { "src": "/Tacones.webp", matched: false },
  { "src": "/Vestido.webp", matched: false }
];

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Shuffle cards
  const shuffleCards = () => {
    const shuffledCards = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
    setGameWon(false);
  };

  // Handle a choice
  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  // Compare 2 selected cards
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === choiceOne.src) {
              return { ...card, matched: true };
            } else {
              return card;
            }
          });
        });
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  // Check for win
  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.matched)) {
      setTimeout(() => setGameWon(true), 500);
    }
  }, [cards]);

  // Reset choices & increase turn
  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1);
    setDisabled(false);
  };

  // Start a new game automatically
  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <div className="App">
      <div className="logo-container">
        <img src="/AGDALOGO.png" alt="AGDA Logo" className="game-logo" />
      </div>

      <div className="game-header">
        <h1>Juego de Memoria</h1>
        <div className="turns-counter">Turnos: <span>{turns}</span></div>
      </div>

      <button onClick={shuffleCards}>Nuevo Juego</button>

      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched}
            disabled={disabled}
          />
        ))}
      </div>

      {gameWon && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>¡Felicitaciones!</h2>
            <p>Completaste el juego en {turns} turnos.</p>
            <button onClick={shuffleCards}>Jugar de Nuevo</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
